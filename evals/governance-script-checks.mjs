// Run with: node evals/governance-script-checks.mjs
// All calls use synthetic transport; no live instance or default connection is used.
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, existsSync, statSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const scripts = resolve(here, "../skills/interop-pro-kit/scripts/governance");
const root = mkdtempSync(join(tmpdir(), "governance-script-checks-"));
const connection = join(root, "connection.json"), statePath = join(root, "fixture.json");
const env = { ...process.env, IO_GOVERNANCE_CONNECTION: connection, GOVERNANCE_FIXTURE_STATE: statePath, NODE_OPTIONS: `--import ${join(here, "governance-fixtures.mjs")}` };
let checks = 0;
const check = (condition) => { assert.ok(condition); checks++; };
function run(script, args, expected = 0) {
  const result = spawnSync(process.execPath, [join(scripts, `${script}.mjs`), ...args], { cwd: root, env, encoding: "utf8", timeout: 5000 });
  assert.equal(result.status, expected, result.stderr);
  return result;
}
const json = result => JSON.parse(result.stdout);
const state = () => JSON.parse(readFileSync(statePath, "utf8"));
const setState = value => writeFileSync(statePath, JSON.stringify(value));
const requestCount = () => existsSync(`${statePath}.requests.jsonl`) ? readFileSync(`${statePath}.requests.jsonl`, "utf8").trim().split("\n").length : 0;
try {
  setState({ types: [{ name: "demo.item", description: "Selected security", aliases: ["stock"], schema: { type: "object", required: ["id"] }, sharingEntries: [] }], rules: [{ id: "global", title: "All apps", text: "Keep ids", scope: "global" }, { id: "local", title: "Items", text: "Keep item", scope: ["demo.item"], category: "selection" }] });
  check(run("types", ["list"], 1).stderr.includes("Not logged in"));
  run("login", ["https://governance.fixture.test", "--username", "fixture", "--password", "fixture-password"]);
  check((statSync(connection).mode & 0o777) === 0o600);
  check(json(run("login", ["whoami"])).instance === "https://governance.fixture.test");
  check(json(run("types", ["search", "stock"]))[0].name === "demo.item");
  check(json(run("types", ["get", "demo.item", "absent", "--rules"])).missing[0] === "absent");
  check(json(run("types", ["get", "demo.item", "--rules"])).rules.every(r => r.scope !== "global"));
  check(json(run("rules", ["list", "--global", "--type", "demo.item"])).rules.length === 2);
  check(json(run("rules", ["list", "--global", "--type", "demo.item", "--category", "selection"])).rules.length === 1);
  check(json(run("rules", ["list", "--category", "absent"])).missing[0] === "absent");
  const ruleFile = join(root, "rule.json");
  const saveRule = (args, fields) => {
    writeFileSync(ruleFile, JSON.stringify(fields));
    return json(run("rules", [...args, "--file", ruleFile]));
  };
  const rule = saveRule(["create"], {
    title: "Keep identifiers", text: "Preserve leading zeros.", scope: ["demo.item"], mandatory: true,
  });
  check(rule.mandatory === true);
  const scoped = json(run("types", ["get", "demo.item", "--rules"])).rules;
  check(scoped.find(r => r.id === rule.id).mandatory === true);
  check(!Object.hasOwn(scoped.find(r => r.id === "local"), "mandatory"));
  const readRule = () => json(run("rules", ["get", rule.id]));
  saveRule(["edit", rule.id], { title: "Keep item identifiers" });
  check(readRule().mandatory === true);
  for (const mandatory of [false, true]) {
    saveRule(["edit", rule.id], { mandatory });
    const saved = readRule();
    check(saved.mandatory === mandatory && saved.title === "Keep item identifiers" && saved.text === rule.text);
  }
  let count = requestCount();
  run("types", ["get", "demo.item,absent"], 1);
  run("types", ["get", "demo.item", "--out", join(root, "bad.json"), "--rules"], 1);
  check(requestCount() === count);
  const exported = join(root, "type.json");
  run("types", ["get", "demo.item", "--out", exported]);
  check(JSON.parse(readFileSync(exported)).name === "demo.item");
  writeFileSync(exported, JSON.stringify({ aliases: ["replacement"], schema: { type: "object" } }));
  run("types", ["edit", "demo.item", "--file", exported]);
  check(!state().types[0].schema.required && state().types[0].aliases.length === 1);
  setState({ ...state(), readOnly: true });
  check(run("types", ["edit", "demo.item", "--file", exported], 1).stderr.includes("read-only"));
  setState({ ...state(), readOnly: false, ambiguousWrite: true });
  writeFileSync(exported, JSON.stringify({ description: "Saved despite lost reply" }));
  check(run("types", ["edit", "demo.item", "--file", exported], 1).stderr.includes("Couldn't reach"));
  check(json(run("types", ["get", "demo.item"])).types[0].description === "Saved despite lost reply");
  setState({ ...state(), html: true });
  check(run("types", ["list"], 1).stderr.includes("isn't JSON"));
  setState({ ...state(), html: false, unavailable: true });
  check(run("types", ["list"], 1).stderr.includes("Couldn't reach"));
  setState({ ...state(), unavailable: false });
  writeFileSync(connection, JSON.stringify({ url: "https://governance.fixture.test", token: "expired-fixture-token", expiresAt: "2000-01-01T00:00:00Z" }));
  count = requestCount();
  check(run("types", ["list"], 1).stderr.includes("run out"));
  check(requestCount() === count);
  writeFileSync(connection, "not JSON");
  check(run("types", ["list"], 1).stderr.includes("damaged"));
  run("login", ["logout"]); check(!existsSync(connection));
  console.log(`${checks} assertions passed against synthetic transport; no live product behavior inferred.`);
} finally { rmSync(root, { recursive: true, force: true }); }
