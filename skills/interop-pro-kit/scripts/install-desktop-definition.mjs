#!/usr/bin/env node
// File placement only. Review the definition against current Desktop documentation first.
import { createHash, randomUUID } from "node:crypto";
import {
  linkSync, lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, unlinkSync, writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join, posix, win32 } from "node:path";
import { fileURLToPath } from "node:url";

function check(condition, message) {
  if (!condition) throw new Error(message);
}

function checkSegment(value) {
  check(value && value === value.trim() && !/[<>:"/\\|?*\x00-\x1f]|[.]$/.test(value)
    && !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(value),
    "Expected one safe filename or profile segment.");
}

const userData = ["interop.io", "io.Connect Desktop", "UserData"];

export function profilePath(platform, home, localAppData, key) {
  checkSegment(key);
  check(/^.+-.+$/.test(key), "Supply the confirmed ENV-REG key.");
  if (platform === "win32") {
    check(/^[A-Za-z]:[\\/]/.test(localAppData), "Missing local LOCALAPPDATA path.");
    return win32.join(localAppData, ...userData, key);
  }
  check(platform === "darwin" && posix.isAbsolute(home), "Requires local Windows or macOS Desktop.");
  return posix.join(home, "Library", "Application Support", ...userData, key);
}

const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const fold = value => value.normalize("NFC").toLowerCase();
const stat = path => lstatSync(path, { throwIfNoEntry: false });

function readDefinition(path) {
  check(stat(path)?.isFile(), "Expected a regular JSON file, without links.");
  const bytes = readFileSync(path);
  let value;
  try {
    value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new Error(`Invalid UTF-8 JSON in ${basename(path)}.`);
  }
  // Inspect identity for collisions only. This does not validate product configuration.
  check(typeof value?.name === "string" && value.name.trim(), `Cannot identify ${basename(path)}.`);
  return { bytes, name: value.name };
}

function inspect(profile, filename, app) {
  let directory = profile;
  for (let depth = 0; depth <= userData.length; depth++) {
    check(stat(directory)?.isDirectory(), "Missing or linked Desktop profile directory.");
    directory = dirname(directory);
  }
  const folder = join(profile, "apps");
  const info = stat(folder);
  if (!info) return;
  check(info.isDirectory(), "Expected an apps directory without links.");
  let existing;
  for (const entry of readdirSync(folder)) {
    if (!/\.json$/i.test(entry)) continue;
    const candidate = readDefinition(join(folder, entry));
    if (entry === filename) {
      check(candidate.name === app.name, "Filename belongs to another application.");
      existing = candidate;
    } else {
      check(fold(entry) !== fold(filename) && fold(candidate.name) !== fold(app.name),
        `Conflicting filename or application identity in ${entry}.`);
    }
  }
  return existing;
}

export function install(profile, source, mode, expected) {
  check((!mode && expected === undefined) || (mode === "--install" && expected === undefined)
    || (mode === "--replace" && /^[a-f0-9]{64}$/.test(expected)), "Invalid install options.");
  const filename = basename(source);
  checkSegment(filename);
  check(/^.+\.json$/i.test(filename), "Supply a reviewed .json file.");
  const app = readDefinition(source);
  const folder = join(profile, "apps");
  const target = join(folder, filename);
  const current = inspect(profile, filename, app);
  const previous = current && digest(current.bytes);
  const sha256 = digest(app.bytes);
  const result = { target, sha256, previous };
  if (previous === sha256) return { ...result, status: "unchanged" };
  if (!mode) return { ...result, status: current ? "would replace" : "would install" };
  check(previous === expected, "Destination differs from expected state. Review again.");

  if (!stat(folder)) mkdirSync(folder, { mode: 0o700 });
  // Stage outside the watched folder. Link publishes new files without overwriting.
  const stage = join(profile, `.definition-${randomUUID()}.tmp`);
  let staged = false;
  try {
    writeFileSync(stage, app.bytes, { flag: "wx", mode: 0o600 });
    staged = true;
    const latest = inspect(profile, filename, app);
    if (current) {
      check(latest && digest(latest.bytes) === expected, "Definition changed during review.");
      renameSync(stage, target);
      staged = false;
    } else {
      check(!latest, "Definition appeared during review.");
      linkSync(stage, target);
    }
    check(readDefinition(target).bytes.equals(app.bytes), "Read-back mismatch. Inspect the destination.");
    return { ...result, status: current ? "replaced" : "installed" };
  } finally {
    if (staged) unlinkSync(stage);
  }
}

if (process.argv[1] && stat(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [key, source, mode, expected, ...extra] = process.argv.slice(2);
    check(key && source && !extra.length,
      "Usage: node install-desktop-definition.mjs ENV-REG source.json [--install | --replace previousSha256]");
    const profile = profilePath(process.platform, homedir(), process.env.LOCALAPPDATA, key);
    console.log(JSON.stringify(install(profile, source, mode, expected)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
