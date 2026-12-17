import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import {
  existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { install, profilePath } from "../skills/interop-pro-kit/scripts/install-desktop-definition.mjs";

const script = fileURLToPath(new URL("../skills/interop-pro-kit/scripts/install-desktop-definition.mjs", import.meta.url));
const key = "QA-EU.WEST";
const sha = data => createHash("sha256").update(data).digest("hex");
// Synthetic identities test file operations, not Desktop schema validity.
const data = JSON.stringify({ name: "pricing", revision: 1 });
const next = JSON.stringify({ name: "pricing", revision: 2 });

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "desktop test "));
  t.after(() => rmSync(root, { force: true, recursive: true }));
  const profile = join(root, "interop.io", "io.Connect Desktop", "UserData", key);
  const source = join(root, "Prices Today.json");
  const apps = join(profile, "apps");
  const target = join(apps, "Prices Today.json");
  mkdirSync(profile, { recursive: true });
  writeFileSync(source, data);
  return { root, profile, source, apps, target };
}

test("Windows and macOS resolve the supplied key under different user roots", () => {
  assert.equal(profilePath("win32", "", "D:\\User Files\\Local", key),
    "D:\\User Files\\Local\\interop.io\\io.Connect Desktop\\UserData\\QA-EU.WEST");
  assert.equal(profilePath("darwin", "/Users/test", "", key),
    "/Users/test/Library/Application Support/interop.io/io.Connect Desktop/UserData/QA-EU.WEST");
  for (const bad of [undefined, "", "..", "../QA-EU", "QA-..\\else", "QA-UK.", "D:QA-UK", "QA", "QA-*"]) {
    assert.throws(() => profilePath("win32", "", "D:\\Local", bad));
    assert.throws(() => profilePath("darwin", "/Users/test", "", bad));
  }
  assert.throws(() => profilePath("linux", "/home/test", "", key));
  assert.throws(() => profilePath("win32", "", undefined, key));
});

test("preview, install, no-op and authorized replacement preserve unrelated files", t => {
  const { profile, source, apps, target } = fixture(t);
  assert.deepEqual(install(profile, source), { target, sha256: sha(data), previous: undefined, status: "would install" });
  assert.equal(existsSync(apps), false);
  assert.equal(install(profile, source, "--install").status, "installed");
  assert.equal(readFileSync(target, "utf8"), data);
  assert.equal(install(profile, source, "--install").status, "unchanged");
  const other = join(apps, "other.json");
  writeFileSync(other, '{"name":"other"}');
  writeFileSync(source, next);
  const preview = install(profile, source);
  assert.equal(preview.previous, sha(data));
  assert.throws(() => install(profile, source, "--install"));
  assert.throws(() => install(profile, source, "--replace", sha("stale")));
  assert.equal(readFileSync(target, "utf8"), data);
  assert.equal(install(profile, source, "--replace", preview.previous).status, "replaced");
  assert.equal(readFileSync(target, "utf8"), next);
  assert.equal(readFileSync(other, "utf8"), '{"name":"other"}');
  assert.deepEqual(readdirSync(profile), ["apps"]);
});

test("reject malformed inputs, missing profiles, crossed identities and stale updates", t => {
  const { root, profile, source, apps, target } = fixture(t);
  assert.throws(() => install(join(profile, "..", "DEMO-INTEROP.IO"), source, "--install"));
  for (const bad of ["{", "null", "[]", "{}", '{"name":" "}', Buffer.from([255])]) {
    writeFileSync(source, bad);
    assert.throws(() => install(profile, source, "--install"));
  }
  assert.equal(existsSync(apps), false);
  writeFileSync(source, data);
  install(profile, source, "--install");
  const other = join(root, "another.json");
  writeFileSync(other, next);
  assert.throws(() => install(profile, other, "--install"), /Conflicting/);
  writeFileSync(source, '{"name":"unrelated"}');
  assert.throws(() => install(profile, source, "--replace", sha(data)), /another application/);
  writeFileSync(source, next);
  const { previous } = install(profile, source);
  writeFileSync(target, '{"name":"pricing","manual":true}');
  assert.throws(() => install(profile, source, "--replace", previous));
  assert.equal(readFileSync(target, "utf8"), '{"name":"pricing","manual":true}');
  assert.deepEqual(readdirSync(apps), ["Prices Today.json"]);
});

test("never follow a redirected apps directory", t => {
  const { root, profile, source, apps } = fixture(t);
  const elsewhere = join(root, "elsewhere");
  mkdirSync(elsewhere);
  symlinkSync(elsewhere, apps, "junction");
  assert.throws(() => install(profile, source, "--install"));
  assert.deepEqual(readdirSync(elsewhere), []);
});

test("the CLI also runs through a linked skill directory", t => {
  const { root } = fixture(t);
  const linked = join(root, "scripts");
  symlinkSync(fileURLToPath(new URL("../skills/interop-pro-kit/scripts/", import.meta.url)), linked, "junction");
  const result = spawnSync(process.execPath, [join(linked, "install-desktop-definition.mjs")], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Usage/);
});

test("CLI targets only the requested disposable user profile", { skip: !["darwin", "win32"].includes(process.platform) }, t => {
  const { root, source } = fixture(t);
  const home = join(root, "test user");
  const local = join(home, "AppData", "Local");
  const profile = profilePath(process.platform, home, local, key);
  const fallback = "DEMO-INTEROP.IO";
  const demo = profilePath(process.platform, home, local, fallback);
  mkdirSync(profile, { recursive: true });
  const run = (selected, ...args) => spawnSync(process.execPath, [script, selected, source, ...args], {
    env: { ...process.env, HOME: home, LOCALAPPDATA: local }, encoding: "utf8",
  });
  assert.equal(run(fallback, "--install").status, 1);
  assert.equal(existsSync(demo), false);
  mkdirSync(demo);
  assert.equal(run(key, "--typo").status, 1);
  assert.equal(JSON.parse(run(key).stdout).status, "would install");
  assert.deepEqual(readdirSync(profile), []);
  const result = run(key, "--install");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readFileSync(join(profile, "apps", "Prices Today.json"), "utf8"), data);
  assert.deepEqual(readdirSync(demo), []);
  writeFileSync(source, next);
  const target = join(demo, "apps", "Prices Today.json");
  assert.equal(JSON.parse(run(fallback).stdout).target, target);
  assert.equal(run(fallback, "--install").status, 0);
  assert.equal(readFileSync(target, "utf8"), next);
  assert.equal(readFileSync(join(profile, "apps", "Prices Today.json"), "utf8"), data);
});
