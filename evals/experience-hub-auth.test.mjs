import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { authorize, keychain, run } from "../skills/interop-pro-kit/scripts/experience-hub.mjs";

const network = globalThis.fetch;
const token = "synthetic.test.value";
const markdown = text => new Response(text, { headers: { "content-type": "text/markdown; charset=utf-8" } });
function memory() {
  let record;
  return { load: () => record, clear: () => { record = null; }, save: value => { record = value; } };
}

async function browser(url, extra) {
  const params = url.searchParams;
  const callback = new URL(params.get("redirect_uri"));
  callback.search = new URLSearchParams({ state: params.get("state"), ...extra });
  return network(callback);
}

test("browser PKCE, bad state ignored, verified login, reuse and local logout", async t => {
  const store = memory();
  const calls = [];
  let login;
  let received;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push(url);
    assert.equal(options.redirect, "manual");
    if (url.pathname === "/oauth/token") {
      const body = options.body;
      assert.equal(url.origin, login.origin);
      assert.equal(options.method, "POST");
      assert.equal(body.get("grant_type"), "authorization_code");
      assert.equal(body.get("client_id"), login.searchParams.get("client_id"));
      assert.equal(body.get("redirect_uri"), login.searchParams.get("redirect_uri"));
      assert.equal(body.get("code"), "fixture");
      assert.equal(body.has("client_secret"), false);
      assert.equal(createHash("sha256").update(body.get("code_verifier")).digest("base64url"),
        login.searchParams.get("code_challenge"));
      return Response.json({ token_type: "Bearer", access_token: token, expires_in: 60 });
    }
    assert.equal(url.hostname, "localhost");
    if (!options.headers.authorization) return new Response(null, { status: 401 });
    assert.equal(options.headers.authorization, "Bearer " + token);
    return markdown(url.pathname === "/index.md" ? "[New topic](/moved.md)" : "# Topic");
  });
  const open = async url => {
    login = url;
    assert.equal(url.protocol, "https:");
    assert.equal(url.searchParams.get("scope"), "read:pages");
    assert.equal(url.searchParams.get("code_challenge_method"), "S256");
    assert.equal(url.searchParams.get("response_type"), "code");
    assert.equal((await browser(url, { state: "different", code: "wrong" })).status, 400);
    received = browser(url, { code: "fixture" });
    await received;
  };
  await assert.rejects(run(["status"], store), { exit: 2 });
  assert.match(await run(["login"], store, open), /verified/);
  assert.equal((await received).status, 200);
  assert.match(await run(["status"], store), /Authenticated/);
  const index = await run(["get"], store);
  const topic = index.match(/\(([^)]+)\)/)[1];
  assert.equal(await run(["get", topic], store), "# Topic");
  assert.equal(calls.filter(u => u.pathname === "/oauth/token").length, 1);
  await run(["logout"], store);
  assert.equal(store.load(), null);
  await assert.rejects(run(["get"], store), { exit: 2 });
});

test("refuse external links, internal API and malformed destinations before transport", async t => {
  const request = t.mock.method(globalThis, "fetch", () => { throw Error("unexpected request"); });
  for (const link of ["https://example.org/a.md", "//example.org/a.md", "http://localhost:9000/a.md",
    "http://user@localhost:5173/a.md", "/api/files", "/api/private.md", "/%61pi/private.md",
    "/index.md?query=1", "/%2fother.md", "/x/%2e%2e%2fapi/test.md", "/bad%ZZ.md"]) {
    await assert.rejects(run(["get", link], memory()), /Expected a Markdown page/);
  }
  assert.equal(request.mock.callCount(), 0);
});

test("redirects, HTML, missing pages, access failures and expiry stay distinct", async t => {
  const store = memory();
  store.save({ token, expires: Date.now() + 60000 });
  for (const [response, expected] of [
    [Response.redirect("https://example.org"), /302/], [new Response("<html>login"), /without usable/],
    [markdown("reflected " + token), /credential/],
    [markdown("<!DOCTYPE html>"), /without usable/], [markdown(" "), /without usable/],
    ...[401, 403, 404, 503].map(status => [new Response("hidden", {status}), new RegExp(String(status))]),
  ]) {
    const mock = t.mock.method(globalThis, "fetch", async (_, options) => {
      assert.equal(options.redirect, "manual");
      return response;
    });
    await assert.rejects(run(["get"], store), expected);
    assert.equal(mock.mock.callCount(), 1);
    mock.mock.restore();
  }
  store.save({ token, expires: 1 });
  await assert.rejects(run(["get"], store), /expired/);
  assert.equal(store.load(), null);
});

test("no exchange on denial, timeout, or occupied callback port", async t => {
  const mock = t.mock.method(globalThis, "fetch", () => { throw Error("unexpected request"); });
  await assert.rejects(authorize(url => browser(url, { error: "access_denied" })), /denied/);
  await assert.rejects(authorize(() => {}, 50), /timed out/);
  const other = createServer();
  await new Promise((resolve, reject) => other.once("error", reject).listen(43817, "127.0.0.1", resolve));
  try {
    await assert.rejects(authorize(() => assert.fail()), /port 43817/);
  } finally { other.close(); }
  assert.equal(mock.mock.callCount(), 0);
});

test("no token saved on exchange failure or insufficient permission", async t => {
  const store = memory();
  const open = url => browser(url, { code: "fixture" });
  let fail = true;
  t.mock.method(globalThis, "fetch", async url => {
    if (url.pathname !== "/oauth/token") return new Response("private", { status: 403 });
    return fail ? new Response("hidden", { status: 400 }) :
      Response.json({ access_token: token, token_type: "Bearer", expires_in: 600 });
  });
  await assert.rejects(run(["login"], store, open), /exchange failed \(HTTP 400\)/);
  assert.equal(store.load(), undefined);
  fail = false;
  await assert.rejects(run(["login"], store, open), { exit: 3 });
  assert.equal(store.load(), undefined);
});

test("synthetic Keychain record survives reopen, isolates projects and clears", {skip: process.platform !== "darwin"}, () => {
  const project = "fixture-" + randomUUID();
  const store = keychain(project);
  const record = {token: "synthetic".repeat(300), expires: 999};
  assert.equal(store.load(), null);
  try {
    store.save(record);
    assert.deepEqual(keychain(project).load(), record);
    assert.equal(keychain(project + "-other").load(), null);
  } finally { store.clear(); }
  assert.equal(store.load(), null);
});
