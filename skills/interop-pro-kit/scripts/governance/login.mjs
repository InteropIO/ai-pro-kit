// src/login.ts
import { parseArgs } from "node:util";

// src/auth0-login.ts
import { setTimeout as sleep } from "node:timers/promises";

// src/browser.ts
import { spawn } from "node:child_process";
function openBrowser(link) {
  const [command, ...args] = opener(link);
  return new Promise((resolve2) => {
    const child = spawn(command, args, {
      stdio: ["ignore", "ignore", "pipe"],
      detached: true
    });
    const timer = setTimeout(() => settle(), 5e3);
    let settled = false;
    let errors = "";
    function settle(failure) {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      child.stderr.destroy();
      child.unref();
      resolve2(failure);
    }
    child.stderr.on("data", (chunk) => {
      errors += chunk.toString();
    });
    child.once("error", (error) => {
      settle(
        error.code === "ENOENT" ? `there is no ${command} command to open it` : error.message
      );
    });
    child.once("close", (code, signal) => {
      settle(
        code === 0 ? void 0 : errors.trim() || `${command} stopped with ${code ?? signal}`
      );
    });
  });
}
function opener(link) {
  switch (process.platform) {
    case "darwin":
      return ["open", link];
    case "win32":
      return ["rundll32", "url.dll,FileProtocolHandler", link];
    default:
      return ["xdg-open", link];
  }
}

// src/instance.ts
var Refusal = class extends Error {
  status;
  constructor(message, status) {
    super(message);
    this.status = status;
  }
};
function get(url, path, login2) {
  return request(url, path, { login: login2 });
}
async function request(url, path, {
  login: login2,
  method = "GET",
  body
}) {
  const endpoint = `${url.replace(/\/+$/, "")}${path}`;
  const headers = {};
  if (login2) {
    headers.authorization = authorization(login2);
  }
  if (body !== void 0) {
    headers["content-type"] = "application/json";
  }
  let response;
  try {
    response = await fetch(endpoint, { method, headers, body });
  } catch (error) {
    throw new Error(`Couldn't reach ${url}: ${failureReason(error)}`);
  }
  const text = await response.text();
  if (!response.ok) {
    throw new Refusal(refusal(response, text), response.status);
  }
  if (response.status === 204) {
    return void 0;
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`The reply from ${endpoint} isn't JSON.`);
  }
}
function authorization(login2) {
  if ("token" in login2) {
    return `Bearer ${login2.token}`;
  }
  const pair = `${login2.username}:${login2.password}`;
  return `Basic ${Buffer.from(pair, "utf8").toString("base64")}`;
}
function refusal(response, text) {
  try {
    const { message } = JSON.parse(text);
    if (typeof message === "string") {
      return message;
    }
    if (Array.isArray(message) && message.every((line) => typeof line === "string")) {
      return message.join("\n");
    }
  } catch {
  }
  return text.trim() || `The instance replied ${response.status} ${response.statusText}`.trim();
}
function failureReason(error) {
  const cause = error instanceof Error ? error.cause : void 0;
  return cause?.message || cause?.code || (error instanceof Error ? error.message : String(error));
}

// src/auth0-login.ts
var deviceGrant = "urn:ietf:params:oauth:grant-type:device_code";
var sandboxRoute = "If this runs somewhere that blocks it, such as a sandbox, log in from your own terminal instead:";
async function deviceLogin({ domain, nativeAppClientId, audience }, { waitSeconds, loginCommand: loginCommand2 }) {
  const started = await callAuth0(
    domain,
    "/oauth/device/code",
    { client_id: nativeAppClientId, audience },
    loginCommand2
  );
  const {
    device_code: deviceCode,
    user_code: userCode,
    verification_uri: plainLink,
    verification_uri_complete: fullLink,
    expires_in: codeLasts,
    interval
  } = started.body;
  const link = typeof fullLink === "string" ? fullLink : plainLink;
  if (started.status !== 200 || typeof deviceCode !== "string" || typeof userCode !== "string" || typeof link !== "string") {
    throw new Error(`Auth0 refused to start the login: ${auth0Reason(started)}`);
  }
  const notOpened = await openBrowser(link);
  if (notOpened && waitSeconds !== void 0) {
    throw new Error(
      `Couldn't open the browser to log in: ${notOpened}.
Log in from your own terminal instead:
  ${loginCommand2}`
    );
  }
  console.error(
    notOpened ? `Couldn't open the browser: ${notOpened}. Open this link to log in:` : "Opened the browser to log in. If it isn't there, open this link:"
  );
  console.error(`  ${link}`);
  console.error(
    `Check that the page shows the code ${userCode}, then log in and confirm.`
  );
  console.error(
    waitSeconds !== void 0 ? `Waiting up to ${waitSeconds} seconds for the login...` : "Waiting for the login..."
  );
  const codeRanOut = `The login code ran out before it was approved. Run login again to get a new one:
  ${loginCommand2}`;
  let pause = (typeof interval === "number" ? interval : 5) * 1e3;
  const deadline = Date.now() + (waitSeconds ?? (typeof codeLasts === "number" ? codeLasts : 900)) * 1e3;
  while (Date.now() < deadline) {
    await sleep(pause);
    const asked = Date.now();
    const reply = await callAuth0(
      domain,
      "/oauth/token",
      {
        grant_type: deviceGrant,
        device_code: deviceCode,
        client_id: nativeAppClientId
      },
      loginCommand2
    );
    const { access_token: token, expires_in: lasts, error } = reply.body;
    if (reply.status === 200 && typeof token === "string") {
      return {
        token,
        expiresAt: typeof lasts === "number" ? new Date(asked + lasts * 1e3).toISOString() : void 0
      };
    }
    switch (error) {
      case "authorization_pending":
        break;
      case "slow_down":
        pause += 5e3;
        break;
      case "expired_token":
        throw new Error(codeRanOut);
      case "access_denied":
        throw new Error("The login was denied in the browser.");
      default:
        throw new Error(`Auth0 refused the login: ${auth0Reason(reply)}`);
    }
  }
  throw new Error(
    waitSeconds !== void 0 ? `Nobody approved the login within ${waitSeconds} seconds. Run login again to get a new code:
  ${loginCommand2}` : codeRanOut
  );
}
async function callAuth0(domain, path, form, loginCommand2) {
  let response;
  let text;
  try {
    response = await fetch(`https://${domain}${path}`, {
      method: "POST",
      body: new URLSearchParams(form)
    });
    text = await response.text();
  } catch (error) {
    throw new Error(
      `Couldn't reach Auth0 at ${domain}: ${failureReason(error)}.
${sandboxRoute}
  ${loginCommand2}`
    );
  }
  let body;
  try {
    body = JSON.parse(text);
  } catch {
  }
  return {
    status: response.status,
    body: typeof body === "object" && body !== null ? body : {}
  };
}
function auth0Reason({ status, body }) {
  const { error, error_description: description } = body;
  if (typeof description === "string" && description) {
    return description;
  }
  return typeof error === "string" && error ? error : `HTTP ${status}`;
}

// src/connection.ts
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join as join2, resolve } from "node:path";

// src/script.ts
import { dirname, join } from "node:path";
async function runScript({
  help: help2,
  commands,
  defaultCommand
}) {
  const args = process.argv.slice(2);
  const name = args[0];
  try {
    if (args.includes("--help") || args.length === 0 && !defaultCommand) {
      console.log(help2);
    } else if (Object.hasOwn(commands, name)) {
      await commands[name](args.slice(1));
    } else if (defaultCommand) {
      await defaultCommand(args);
    } else {
      throw new Error(`Unknown command '${name}'.
${help2}`);
    }
    process.exitCode = 0;
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    if (isParseError(error)) {
      console.error(help2);
    }
    process.exitCode = 1;
  }
}
function scriptCommand(script, ...words) {
  const path = join(dirname(process.argv[1]), script);
  return ["node", ...[path, ...words].map(shellWord)].join(" ");
}
function shellWord(text) {
  return /^[\w@%+=:,./-]+$/.test(text) ? text : `'${text.replaceAll("'", `'\\''`)}'`;
}
function isParseError(error) {
  const code = error?.code;
  return typeof code === "string" && code.startsWith("ERR_PARSE_ARGS");
}

// src/login-routes.ts
function loginRoutes() {
  const command = `${loginCommand()} <url>`;
  return [
    "Log in with:",
    `  ${command}`,
    "On an Auth0 instance, this opens the browser to log in there.",
    "On a basic instance, run it in your own terminal, where it asks for what it needs, or give everything as parameters:",
    `  ${command} --username <name> --password <password>`
  ].join("\n");
}
function loginCommand(url) {
  return url === void 0 ? scriptCommand("login.mjs") : scriptCommand("login.mjs", url);
}

// src/connection.ts
function connectionFile() {
  const named = process.env.IO_GOVERNANCE_CONNECTION;
  return named ? resolve(named) : join2(homedir(), ".io-governance.json");
}
async function readConnection() {
  const file = connectionFile();
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch (error) {
    if (isMissingFile(error)) {
      return void 0;
    }
    throw new Error(
      `Couldn't read the saved connection in ${file}: ${reason(error)}`
    );
  }
  try {
    const { url, username, password, token, expiresAt } = JSON.parse(
      text
    );
    if (typeof url === "string") {
      if (typeof token === "string" && (expiresAt === void 0 || typeof expiresAt === "string")) {
        return { url, token, expiresAt };
      }
      if (typeof username === "string" && typeof password === "string") {
        return { url, username, password };
      }
    }
  } catch {
  }
  throw new Error(
    `The saved connection in ${file} is damaged. Log in again to replace it.`
  );
}
async function saveConnection(connection) {
  const file = connectionFile();
  const draft = `${file}.${process.pid}.tmp`;
  try {
    await writeFile(draft, JSON.stringify(connection), {
      mode: 384,
      flag: "wx"
    });
    await rename(draft, file);
  } catch (error) {
    await rm(draft, { force: true }).catch(() => {
    });
    throw new Error(
      `Couldn't save the connection in ${file}: ${reason(error)}.`
    );
  }
}
async function requireConnection() {
  const connection = await readConnection();
  if (!connection) {
    throw new Error(`Not logged in.
${loginRoutes()}`);
  }
  if ("token" in connection && connection.expiresAt !== void 0 && Date.parse(connection.expiresAt) <= Date.now()) {
    throw new Error(
      `The login to ${connection.url} has run out. Log in again with:
  ${loginCommand()}`
    );
  }
  return connection;
}
async function deleteConnection() {
  await rm(connectionFile(), { force: true });
}
function isMissingFile(error) {
  return error?.code === "ENOENT";
}
function reason(error) {
  return error instanceof Error ? error.message : String(error);
}

// src/records.ts
function print(value) {
  console.log(JSON.stringify(value, null, 2));
}

// src/terminal.ts
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
function hasTerminal() {
  return Boolean(process.stdin.isTTY && process.stderr.isTTY);
}
function ask(question, { hidden = false } = {}) {
  const output = hidden ? new Writable({ write: (_chunk, _encoding, done) => done() }) : process.stderr;
  const lines = createInterface({
    input: process.stdin,
    output,
    terminal: true,
    historySize: 0
  });
  return new Promise((resolve2, reject) => {
    let answered = false;
    lines.once("line", (line) => {
      answered = true;
      lines.close();
      if (hidden) {
        process.stderr.write("\n");
      }
      resolve2(line);
    });
    lines.once("close", () => {
      if (!answered) {
        process.stderr.write("\n");
        reject(new Error("Cancelled."));
      }
    });
    if (hidden) {
      process.stderr.write(question);
    } else {
      lines.setPrompt(question);
      lines.prompt();
    }
  });
}

// src/login.ts
var agentWaitSeconds = 90;
var help = `Usage: node <this skill's folder>/scripts/login.mjs [<url> | whoami | logout]

  [<url>] [--username <name>] [--password <password>]
             Log in and save the connection. Without a URL, logs in again
             to the saved instance. On an Auth0 instance, opens the browser
             to log in there and takes no --username or --password; with no
             terminal, it waits up to 90 seconds for the login. On a basic
             instance, asks in a terminal for anything not given, with the
             password hidden.
  whoami     Show the saved instance, and the name and role on it
  logout     Delete the saved connection
  --help     Print this list

Examples:
  login.mjs https://governance.acme.com
  login.mjs https://governance.acme.com --username jo --password <password>
  login.mjs
  login.mjs whoami
  login.mjs logout`;
async function login(args) {
  const { values, positionals } = parseArgs({
    args,
    options: {
      username: { type: "string" },
      password: { type: "string" }
    },
    allowPositionals: true
  });
  if (positionals.length > 1) {
    throw new Error(
      `login.mjs takes one URL, but was given ${positionals.length}.
${loginRoutes()}`
    );
  }
  const givenUrl = positionals[0] || (await readConnection())?.url;
  if (!givenUrl && !hasTerminal()) {
    throw new Error(
      `login.mjs is missing the ${listed(["URL", ...missingFrom(values)])}.
${loginRoutes()}`
    );
  }
  const url = givenUrl || (await ask("Instance URL: ")).trim();
  const address = checkUrl(url);
  const reply = await get(url, "/auth-mode");
  const mode = isRecord(reply) ? reply : void 0;
  if (mode?.type === "basic") {
    await basicLogin(url, address, values);
  } else if (mode?.type === "auth0") {
    await auth0Login(url, address, mode, values);
  } else {
    throw new Error(
      `This instance's auth mode is ${JSON.stringify(mode?.type)}, and login.mjs can only log in to basic and auth0 instances.`
    );
  }
}
async function basicLogin(url, address, values) {
  const missing = missingFrom(values);
  if (missing.length > 0 && !hasTerminal()) {
    throw new Error(
      `login.mjs is missing the ${listed(missing)}.
${loginRoutes()}`
    );
  }
  if (isPlainHttp(address)) {
    console.error(
      `Warning: ${url} uses plain http, so the password is sent unencrypted.`
    );
  }
  const username = values.username || await ask("Username: ");
  const password = values.password || await ask("Password: ", { hidden: true });
  await finishLogin({ url, username, password });
}
async function auth0Login(url, address, mode, values) {
  if (values.username !== void 0 || values.password !== void 0) {
    throw new Error(
      `This instance logs in through Auth0, in the browser, so login.mjs takes no --username or --password for it. Log in with:
  ${loginCommand(url)}`
    );
  }
  const { domain, nativeAppClientId, audience } = mode;
  if (typeof domain !== "string" || typeof nativeAppClientId !== "string" || typeof audience !== "string") {
    throw new Error(
      "The instance's /auth-mode reply lacks the Auth0 domain, client ID or audience a login needs."
    );
  }
  if (isPlainHttp(address)) {
    console.error(
      `Warning: ${url} uses plain http, so the login token is sent unencrypted.`
    );
  }
  const credentials = await deviceLogin(
    { domain, nativeAppClientId, audience },
    {
      waitSeconds: hasTerminal() ? void 0 : agentWaitSeconds,
      loginCommand: loginCommand(url)
    }
  );
  await finishLogin({ url, ...credentials });
}
async function finishLogin(connection) {
  const { name, role } = await identify(connection);
  try {
    await saveConnection(connection);
  } catch (error) {
    throw new Error(
      `${error instanceof Error ? error.message : String(error)}
If this runs somewhere that can't write to that folder, such as a sandbox, log in from your own terminal instead:
  ${loginCommand(connection.url)}`
    );
  }
  console.log(`Logged in as ${name}, with the ${role} role.`);
}
async function whoami(args) {
  parseArgs({ args, options: {} });
  const connection = await requireConnection();
  const identity = await identify(connection);
  print({ instance: connection.url, ...identity });
}
async function logout(args) {
  parseArgs({ args, options: {} });
  await deleteConnection();
  console.log("Logged out.");
}
async function identify(connection) {
  const reply = await get(connection.url, "/whoami", connection);
  if (isRecord(reply) && typeof reply.name === "string" && typeof reply.role === "string") {
    return { name: reply.name, role: reply.role };
  }
  throw new Error("The instance's /whoami reply has no name and role.");
}
function missingFrom(values) {
  return [
    !values.username && "username",
    !values.password && "password"
  ].filter((field) => field !== false);
}
function checkUrl(url) {
  let address;
  try {
    address = new URL(url);
  } catch {
    throw new Error(
      "The instance URL must be a full address, such as http://localhost:3000."
    );
  }
  if (address.protocol !== "http:" && address.protocol !== "https:") {
    throw new Error("The instance URL must start with http:// or https://.");
  }
  if (address.username || address.password) {
    throw new Error(
      "Give the login with --username and --password, not inside the URL."
    );
  }
  return address;
}
function isPlainHttp(address) {
  return address.protocol === "http:" && !isLoopback(address.hostname);
}
function isLoopback(hostname) {
  return hostname === "localhost" || hostname.endsWith(".localhost") || hostname === "[::1]" || /^127(?:\.\d+){3}$/.test(hostname);
}
function listed(items) {
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : items[0];
}
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
await runScript({ help, commands: { whoami, logout }, defaultCommand: login });
