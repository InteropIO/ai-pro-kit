// src/rules.ts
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

// src/rules.ts
var help = `Usage: node <this skill's folder>/scripts/rules.mjs <command>

Commands:
  list [--global] [--type <name>...] [--category <name>...]
             Print every rule. --global keeps only the global rules, and
             --type only the rules naming any of those types. Given both,
             prints the global rules plus those types' rules. --category
             keeps only the rules in any of those categories. Prints
             { rules, missing }, where missing lists each type name that
             isn't a saved type and each category no rule has. Give each
             type name and category as its own argument.
  categories Print the categories in use, each once and sorted
  get <id>   Print one rule
  get <id> --out <path>
             Write one rule to a file as a plain record, ready to change
             and send back with edit
  create --file <path>
             Save a new rule from a JSON file holding its scope, and print
             the saved record
  edit <id> --file <path>
             Send the fields in a JSON file as an edit, and print the
             edited record. Each field sent replaces the saved one whole.
  delete <id>
             Delete a rule

Options:
  --file <path>
             Sends the file's text to the instance as it is, as the new
             rule for create or the fields to change for edit. The
             instance checks it and names anything to fix.
  --out <path>
             Writes the rule to this file instead of printing it, as the
             plain record that edit takes back through --file
  --help     Print this list

Examples:
  rules.mjs list --global
  rules.mjs list --type acme.client acme.portfolio
  rules.mjs list --global --type acme.client acme.portfolio
  rules.mjs list --category interop intents
  rules.mjs categories
  rules.mjs get 3b241101-e2bb-4255-8caf-4136c566a962
  rules.mjs get 3b241101-e2bb-4255-8caf-4136c566a962 --out /tmp/rule.json
  rules.mjs create --file /tmp/rule.json
  rules.mjs edit 3b241101-e2bb-4255-8caf-4136c566a962 --file /tmp/rule.json
  rules.mjs delete 3b241101-e2bb-4255-8caf-4136c566a962`;
async function listRules(args) {
  const { values, tokens } = parseArgs({
    args,
    options: {
      global: { type: "boolean" },
      type: { type: "string", multiple: true },
      category: { type: "string", multiple: true }
    },
    allowPositionals: true,
    tokens: true
  });
  const words = optionWords(tokens);
  refuseCommaNames(
    words.type,
    "Give each name as its own argument after --type:",
    (split) => [
      scriptCommand(
        "rules.mjs",
        "list",
        ...values.global ? ["--global"] : [],
        "--type",
        ...split,
        ...words.category.length ? ["--category", ...words.category] : []
      )
    ]
  );
  const query = new URLSearchParams();
  if (values.global) {
    query.append("scope", "global");
  }
  for (const name of words.type) {
    query.append("scope", name);
  }
  for (const category of words.category) {
    query.append("category", category);
  }
  const connection = await requireConnection();
  print(
    await get(
      connection.url,
      query.size ? `/rules?${query}` : "/rules",
      connection
    )
  );
}
async function listCategories(args) {
  parseArgs({ args, options: {} });
  const connection = await requireConnection();
  print(await get(connection.url, "/rules/categories", connection));
}
async function getRule(args) {
  const { values, positionals } = parseArgs({
    args,
    options: { out: { type: "string" } },
    allowPositionals: true
  });
  const path = rulePath(oneId("rules.mjs get", positionals));
  const connection = await requireConnection();
  const rule = await get(connection.url, path, connection);
  if (values.out === void 0) {
    print(rule);
  } else {
    await writeRecordFile(values.out, rule, "rule");
  }
}
async function createRule(args) {
  const { values } = parseArgs({ args, options: { file: { type: "string" } } });
  if (!values.file) {
    throw new Error(
      "rules.mjs create needs --file <path>, a JSON file holding the new rule and its scope."
    );
  }
  const body = await readRecordFile(values.file, "rule");
  const connection = await requireConnection();
  print(await post(connection.url, "/rules", connection, body));
}
async function editRule(args) {
  const { values, positionals } = parseArgs({
    args,
    options: { file: { type: "string" } },
    allowPositionals: true
  });
  const path = rulePath(oneId("rules.mjs edit", positionals));
  if (!values.file) {
    throw new Error(
      "rules.mjs edit needs --file <path>, a JSON file holding the fields to change."
    );
  }
  const body = await readRecordFile(values.file, "rule");
  const connection = await requireConnection();
  print(await patch(connection.url, path, connection, body));
}
async function deleteRule(args) {
  const { positionals } = parseArgs({
    args,
    options: {},
    allowPositionals: true
  });
  const path = rulePath(oneId("rules.mjs delete", positionals));
  const connection = await requireConnection();
  await remove(connection.url, path, connection);
}
function optionWords(tokens) {
  const words = { type: [], category: [] };
  let after;
  for (const token of tokens) {
    if (token.kind === "option") {
      after = token.name === "type" || token.name === "category" ? token.name : void 0;
      if (after && token.value !== void 0) {
        words[after].push(token.value);
      }
    } else if (token.kind === "positional") {
      if (!after) {
        throw new Error(
          `Unexpected argument '${token.value}'. Type names go after --type, and categories after --category.`
        );
      }
      words[after].push(token.value);
    }
  }
  return words;
}
function oneId(command, ids) {
  if (ids.length !== 1) {
    throw new Error(`${command} takes exactly one rule id.`);
  }
  return ids[0];
}
function rulePath(id) {
  return recordPath("/rules", id, "rule id");
}
await runScript({
  help,
  commands: {
    list: listRules,
    categories: listCategories,
    get: getRule,
    create: createRule,
    edit: editRule,
    delete: deleteRule
  }
});
