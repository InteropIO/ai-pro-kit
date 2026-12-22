#!/usr/bin/env node
import { execFile, spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { readFileSync, realpathSync } from "node:fs";
import { createServer } from "node:http";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

// Public registration for the local pilot. No client secret or refresh grant.
const issuer = "https://glue42.eu.auth0.com";
const clientId = "F1XEzo2E7cjJ4rj7I4GVB9ES3cIJ5XkZ";
const audience = "experience-hub-api";
const callback = new URL("http://127.0.0.1:43817/callback");
const guide = readFileSync(new URL("../references/experience-hub.md", import.meta.url), "utf8");
const index = new URL(guide.match(/\[Hub Markdown index\]\(([^)]+)\)/)[1]);
const hash = value => createHash("sha256").update(value).digest("base64url");
const random = () => randomBytes(32).toString("base64url");
const usage = "node experience-hub.mjs status | login | get [page] | logout | session";

class HubError extends Error {
  constructor(message, exit = 1) {
    super(message);
    this.exit = exit;
  }
}

function pageUrl(page) {
  let url;
  try {
    url = new URL(page ?? index, index);
    const path = decodeURIComponent(url.pathname);
    if (url.origin === index.origin && !url.username && !url.password && !url.search &&
        path.endsWith(".md") && !path.startsWith("//") && !/^\/api\//i.test(path) &&
        !/[\\%?#\x00-\x1f\x7f]/.test(path) && !path.split("/").includes("..")) {
      url.hash = "";
      return url;
    }
  } catch { /* Reject malformed links without echoing them. */ }
  throw new HubError("Expected a Markdown page on the configured Hub origin.");
}

async function request(url, options) {
  try {
    return await fetch(url, { ...options, redirect: "manual", signal: AbortSignal.timeout(15000) });
  } catch {
    throw new HubError(url.origin === index.origin ? "Local Hub unreachable." : "Auth0 unreachable.");
  }
}

async function readPage(url, token) {
  // The local pilot sends bearer credentials over loopback only. Refuse to
  // run through an HTTP proxy when Node's environment proxy support is on.
  if (url.hostname !== "localhost" ||
      ((process.env.http_proxy || process.env.HTTP_PROXY) &&
       (process.env.NODE_USE_ENV_PROXY === "1" || process.execArgv.includes("--use-env-proxy") ||
        process.env.NODE_OPTIONS?.includes("--use-env-proxy")))) {
    throw new HubError("The Hub helper requires direct localhost access.");
  }
  const headers = { accept: "text/markdown" };
  if (token) headers.authorization = "Bearer " + token;
  const response = await request(url, { headers });
  const status = response.status;
  if (status === 401) throw new HubError("Hub HTTP 401. Run login.", 2);
  if (status === 403) throw new HubError("Hub HTTP 403. Check read:pages for the account and application.", 3);
  if (status !== 200) throw new HubError("Hub HTTP " + status + (status >= 300 && status < 400 ? ". Redirect refused." : "."));
  const text = await response.text();
  if (token && text.includes(token)) throw new HubError("Refusing to display a credential in the Hub response.");
  if (!/^text\/markdown(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "") ||
      !text.trim() || /^\s*<(?:!doctype\s+html|html\b)/i.test(text)) {
    throw new HubError("Hub HTTP 200 without usable Markdown.");
  }
  return text;
}

async function openBrowser(url) {
  const commands = {
    darwin: ["/usr/bin/open", url.href],
    linux: ["xdg-open", url.href],
    win32: ["rundll32.exe", "url.dll,FileProtocolHandler", url.href],
  };
  const [file, ...args] = commands[process.platform] ?? [];
  try {
    await promisify(execFile)(file, args, { timeout: 15000 });
  } catch {
    throw new HubError("Could not open the system browser on this host.");
  }
  console.error("Complete the Interop Pro Kit sign-in in your browser.");
}

// Bind before opening the browser. Ignore unrelated requests and consume state once.
export async function authorize(open = openBrowser, timeout = 300000) {
  const state = random();
  const verifier = random();
  const url = new URL("/authorize", issuer);
  url.search = new URLSearchParams({
    response_type: "code", client_id: clientId, audience, scope: "read:pages",
    redirect_uri: callback.href, state, code_challenge: hash(verifier), code_challenge_method: "S256",
  });
  const code = await new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("Referrer-Policy", "no-referrer");
      res.setHeader("Connection", "close");
      if (req.method !== "GET" || req.headers.host !== callback.host ||
          !req.url.startsWith(callback.pathname + "?")) {
        return res.writeHead(404).end();
      }
      const params = new URLSearchParams(req.url.slice(callback.pathname.length + 1));
      if (params.getAll("state").length !== 1 || params.get("state") !== state) {
        return res.writeHead(400).end("Invalid login state.");
      }
      if (params.has("error") || !params.get("code") || params.getAll("code").length !== 1) {
        res.writeHead(400).end("Sign-in was not completed. Return to your agent.");
        return finish(new HubError("Auth0 sign-in denied or incomplete."));
      }
      res.end("Authorization received. You can close this tab and return to your agent.");
      finish(null, params.get("code"));
    });
    const timer = setTimeout(() => finish(new HubError("Auth0 sign-in timed out.")), timeout);
    function finish(error, value) {
      clearTimeout(timer);
      server.close();
      server.closeAllConnections();
      if (error) reject(error);
      else resolve(value);
    }
    server.on("error", () => finish(new HubError("Cannot listen on the registered callback port 43817.")));
    server.listen(Number(callback.port), callback.hostname, () => {
      Promise.resolve().then(() => open(url)).catch(finish);
    });
  });
  const response = await request(new URL("/oauth/token", issuer), {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "authorization_code", client_id: clientId, code,
      redirect_uri: callback.href, code_verifier: verifier,
    }),
  });
  if (response.status !== 200) throw new HubError("Auth0 token exchange failed (HTTP " + response.status + ").");
  const data = await response.json().catch(() => null);
  if (typeof data?.token_type !== "string" || data.token_type.toLowerCase() !== "bearer" ||
      typeof data.access_token !== "string" ||
      !/^[A-Za-z0-9._~-]+$/.test(data.access_token) || !Number.isSafeInteger(data.expires_in) ||
      data.expires_in <= 0) throw new HubError("Invalid Auth0 access token response.");
  return { token: data.access_token, expires: Date.now() + data.expires_in * 1000 };
}

// Keep the token out of argv, environment variables, files and diagnostics.
export function keychain(project = process.cwd()) {
  const account = hash(JSON.stringify([project, index.origin, issuer, audience, clientId]));
  const item = ["-s", "io.interop.pro-kit.hub", "-a", account];
  function security(args, input) {
    const result = spawnSync("/usr/bin/security", args, { encoding: "utf8", input, timeout: 15000 });
    if (result.status === 44 && !input) return null;
    if (result.status !== 0) throw new HubError("Could not access macOS Keychain.");
    return result.stdout.trim();
  }
  return {
    load() {
      const encoded = security(["find-generic-password", ...item, "-w"]);
      if (!encoded) return null;
      return JSON.parse(Buffer.from(encoded, "base64url").toString());
    },
    save(record) {
      const encoded = Buffer.from(JSON.stringify(record)).toString("base64url");
      security(["-i"], "add-generic-password -U " + item.join(" ") + " -w " + encoded + "\n");
      if (security(["find-generic-password", ...item, "-w"]) !== encoded) {
        throw new HubError("Could not verify the Keychain save.");
      }
    },
    clear() { security(["delete-generic-password", ...item]); },
  };
}

export async function run(args, store, open) {
  const [action, page] = args;
  if (args.length > (action === "get" ? 2 : 1)) throw new HubError(usage);
  if (action === "logout") {
    store.clear();
    return "Local Hub token cleared. The browser sign-in is unchanged.";
  }
  if (action === "login") {
    const record = await authorize(open);
    await readPage(index, record.token);
    store.save(record);
    return "Signed in. Hub index verified (HTTP 200, Markdown).";
  }
  if (action !== "get" && action !== "status") throw new HubError(usage);
  const url = pageUrl(page);
  const record = store.load();
  if (record && !(record.expires > Date.now() + 5000)) {
    store.clear();
    throw new HubError("Hub token expired. Run login.", 2);
  }
  const text = await readPage(url, record?.token);
  if (action === "get") return text;
  return (record ? "Authenticated" : "Accessible without login") + ". Hub index verified (HTTP 200, Markdown).";
}

function report(error) {
  console.error(error instanceof HubError ? error.message : "Hub operation failed. No credentials displayed.");
  return error instanceof HubError ? error.exit : 1;
}

async function main(args) {
  if (!args.length || args[0] === "--help") return console.log(usage);
  if (args.length === 1 && args[0] === "session") {
    let record;
    const memory = { load: () => record, save: value => { record = value; }, clear: () => { record = null; } };
    const lines = createInterface({ input: process.stdin, terminal: false });
    console.error("In-memory Hub session. Enter status, login, get [page] or logout.");
    for await (const line of lines) {
      const command = line.trim().split(/\s+/);
      try { console.log(await run(command, memory)); } catch (error) { report(error); }
      if (command[0] === "logout") break;
    }
    return;
  }
  if (process.platform !== "darwin") throw new HubError("Use session mode for in-memory access on this platform.");
  console.log(await run(args, keychain()));
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  main(process.argv.slice(2)).catch(error => { process.exitCode = report(error); });
}
