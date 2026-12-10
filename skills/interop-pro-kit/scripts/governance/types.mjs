// src/types.ts
import { parseArgs } from "node:util";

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
function isMissingFile(error) {
  return error?.code === "ENOENT";
}
function reason(error) {
  return error instanceof Error ? error.message : String(error);
}

// src/instance.ts
var Refusal = class extends Error {
  status;
  constructor(message, status) {
    super(message);
    this.status = status;
  }
};
function get(url, path, login) {
  return request(url, path, { login });
}
function post(url, path, login, body) {
  return request(url, path, { login, method: "POST", body });
}
function patch(url, path, login, body) {
  return request(url, path, { login, method: "PATCH", body });
}
async function remove(url, path, login) {
  await request(url, path, { login, method: "DELETE" });
}
async function request(url, path, {
  login,
  method = "GET",
  body
}) {
  const endpoint = `${url.replace(/\/+$/, "")}${path}`;
  const headers = {};
  if (login) {
    headers.authorization = authorization(login);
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
function authorization(login) {
  if ("token" in login) {
    return `Bearer ${login.token}`;
  }
  const pair = `${login.username}:${login.password}`;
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

// src/records.ts
import { readFile as readFile2, writeFile as writeFile2 } from "node:fs/promises";
function print(value) {
  console.log(JSON.stringify(value, null, 2));
}
async function readRecordFile(path, kind) {
  try {
    return await readFile2(path, "utf8");
  } catch (error) {
    throw new Error(`Couldn't read the ${kind} file: ${reason2(error)}`);
  }
}
async function writeRecordFile(path, record, kind) {
  try {
    await writeFile2(path, `${JSON.stringify(record, null, 2)}
`);
  } catch (error) {
    throw new Error(`Couldn't write the ${kind} file: ${reason2(error)}`);
  }
}
function recordPath(route, key, what) {
  if (key === "" || key === "." || key === "..") {
    throw new Error(`${JSON.stringify(key)} isn't a ${what}.`);
  }
  return `${route}/${encodeURIComponent(key)}`;
}
function reason2(error) {
  return error instanceof Error ? error.message : String(error);
}

// src/type-names.ts
function refuseCommaNames(names, lead, commands) {
  const joined = names.filter((name) => name.includes(","));
  if (joined.length === 0) {
    return;
  }
  const split = names.flatMap((name) => name.split(",")).map((name) => name.trim()).filter((name) => name !== "");
  const quoted = joined.map((name) => JSON.stringify(name)).join(", ");
  throw new Error(
    [
      `A type name can't hold a comma: ${quoted}. ${lead}`,
      ...commands(split).map((command) => `  ${command}`)
    ].join("\n")
  );
}

// src/types.ts
var help = `Usage: node <this skill's folder>/scripts/types.mjs <command>

Commands:
  search <word>... [--full]
             Print the summaries of the types whose name, description or
             aliases match the words
  list [--full]
             Print every type's summary
  get <name>... [--rules]
             Print full types by exact name, as { "types": [...],
             "missing": [...] }. Give each name as its own argument.
  get <name> --out <path>
             Write one type to a file as a plain record, ready to change
             and send back with edit
  create --file <path>
             Save a new type from a JSON file, and print the saved record
  edit <name> --file <path>
             Send the fields in a JSON file as an edit, and print the
             edited record. Each field sent replaces the saved one whole.
  delete <name>
             Delete a type

Options:
  --full     Prints full types in place of summaries, for search and list
  --rules    Adds the rules that name any of the types to get, as
             { "types": [...], "missing": [...], "rules": [...] }. The
             global rules are left out. Not with --out.
  --file <path>
             Sends the file's text to the instance as it is, as the new
             type for create or the fields to change for edit. The
             instance checks it and names anything to fix.
  --out <path>
             Writes the type to this file instead of printing it, as the
             plain record that edit takes back through --file
  --help     Print this list

Examples:
  types.mjs search client customer
  types.mjs list --full
  types.mjs get acme.client acme.portfolio
  types.mjs get acme.client acme.portfolio --rules
  types.mjs get acme.client --out /tmp/acme.client.json
  types.mjs create --file /tmp/acme.portfolio.json
  types.mjs edit acme.client --file /tmp/acme.client.json
  types.mjs delete acme.portfolio`;
var fullOption = { full: { type: "boolean" } };
async function searchTypes(args) {
  const { values, positionals } = parseArgs({
    args,
    options: fullOption,
    allowPositionals: true
  });
  const words = positionals.join(" ");
  if (!words.trim()) {
    throw new Error(
      "types.mjs search needs at least one word. To see every type, use types.mjs list."
    );
  }
  const connection = await requireConnection();
  print(
    await get(connection.url, listPath({ q: words }, values.full), connection)
  );
}
async function listTypes(args) {
  const { values } = parseArgs({ args, options: fullOption });
  const connection = await requireConnection();
  print(await get(connection.url, listPath({}, values.full), connection));
}
async function getTypes(args) {
  const { values, positionals: names } = parseArgs({
    args,
    options: { out: { type: "string" }, rules: { type: "boolean" } },
    allowPositionals: true
  });
  if (values.rules && values.out !== void 0) {
    throw new Error(
      "types.mjs get --rules can't go with --out, which writes one plain record for an edit. Leave out --rules to write a type to a file, or --out to print the types with their rules."
    );
  }
  if (names.length === 0) {
    throw new Error("types.mjs get needs at least one type name.");
  }
  if (values.out !== void 0) {
    refuseCommaNames(
      names,
      "types.mjs get --out writes one type, so run it once per name:",
      (split) => split.map(
        (name) => `${scriptCommand("types.mjs", "get", name)} --out <path>`
      )
    );
    await exportType(oneName("types.mjs get --out", names), values.out);
    return;
  }
  refuseCommaNames(names, "Give each name as its own argument:", (split) => [
    scriptCommand(
      "types.mjs",
      "get",
      ...split,
      ...values.rules ? ["--rules"] : []
    )
  ]);
  const path = typesPath(names);
  const connection = await requireConnection();
  if (!values.rules) {
    print(await get(connection.url, path, connection));
    return;
  }
  const query = new URLSearchParams();
  for (const name of names) {
    query.append("scope", name);
  }
  const [{ types, missing }, { rules }] = await Promise.all([
    get(connection.url, path, connection),
    get(connection.url, `/rules?${query}`, connection)
  ]);
  print({ types, missing, rules });
}
async function createType(args) {
  const { values } = parseArgs({ args, options: { file: { type: "string" } } });
  if (!values.file) {
    throw new Error(
      "types.mjs create needs --file <path>, a JSON file holding the new type."
    );
  }
  const body = await readRecordFile(values.file, "type");
  const connection = await requireConnection();
  print(await post(connection.url, "/types", connection, body));
}
async function editType(args) {
  const { values, positionals } = parseArgs({
    args,
    options: { file: { type: "string" } },
    allowPositionals: true
  });
  refuseCommaNames(
    positionals,
    "types.mjs edit takes one type name, so run it once per name:",
    (split) => split.map(
      (name) => `${scriptCommand("types.mjs", "edit", name)} --file <path>`
    )
  );
  const path = typePath(oneName("types.mjs edit", positionals));
  if (!values.file) {
    throw new Error(
      "types.mjs edit needs --file <path>, a JSON file holding the fields to change."
    );
  }
  const body = await readRecordFile(values.file, "type");
  const connection = await requireConnection();
  print(await patch(connection.url, path, connection, body));
}
async function deleteType(args) {
  const { positionals } = parseArgs({
    args,
    options: {},
    allowPositionals: true
  });
  refuseCommaNames(
    positionals,
    "types.mjs delete takes one type name, so run it once per name:",
    (split) => split.map((name) => scriptCommand("types.mjs", "delete", name))
  );
  const path = typePath(oneName("types.mjs delete", positionals));
  const connection = await requireConnection();
  await remove(connection.url, path, connection);
}
async function exportType(name, out) {
  const path = typePath(name);
  const connection = await requireConnection();
  const { types } = await get(connection.url, path, connection);
  const type = types.find((saved) => saved.name === name);
  if (!type) {
    throw new Error(
      `No type named ${name}. Find its exact name with types.mjs search <words>.`
    );
  }
  await writeRecordFile(out, type, "type");
}
function oneName(command, names) {
  if (names.length !== 1) {
    throw new Error(`${command} takes exactly one type name.`);
  }
  return names[0];
}
function typePath(name) {
  return recordPath("/types", name, "type name");
}
function typesPath(names) {
  return names.length === 1 ? typePath(names[0]) : `/types/${names.map(encodeURIComponent).join(",")}`;
}
function listPath(query, full) {
  const params = new URLSearchParams(query);
  if (full) {
    params.set("full", "true");
  }
  const text = params.toString();
  return text ? `/types?${text}` : "/types";
}
await runScript({
  help,
  commands: {
    search: searchTypes,
    list: listTypes,
    get: getTypes,
    create: createType,
    edit: editType,
    delete: deleteType
  }
});
