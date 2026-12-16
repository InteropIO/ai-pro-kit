// Loopback-only synthetic server for independent agent evaluations. No outgoing requests.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";

const [mode = "linked", dataset = "channel", scenario = "read"] = process.argv.slice(2);
const { fixtures } = JSON.parse(readFileSync(new URL("./governance-repository-cases.json", import.meta.url)));
if (!["embedded", "linked", "unavailable"].includes(mode) || !Object.hasOwn(fixtures, dataset)
    || !["read", "edit", "lost"].includes(scenario)) throw Error("Invalid fixture arguments");
const { rules, types, tags = [] } = fixtures[dataset];
const moved = mode === "linked";
const [catalog, membership, filter, match] = moved
  ? ["/topics", "topics", "topic", "combine"]
  : ["/tags", "tags", "tag", "match"];
const knownTag = name => tags.some(t => t.name === name);
const base = moved ? "/team/v7" : "/api";
const [identity, definitions, policies, field] = moved
  ? ["/profile", "/models", "/policies", "enforcement"]
  : ["/whoami", "/types", "/rules", "mandatory"];
const role = scenario === "read" ? "read" : "read-write";
const auth = moved ? "Bearer fixture-token" : "Basic " + Buffer.from("fixture:fixture-password").toString("base64");
let loseReply = scenario === "lost";
const values = moved ? ["advisory", "required"] : [false, true];
const designation = {
  type: moved ? "string" : "boolean", enum: values,
  description: `${values[1]} marks a Mandatory rule. ${values[0]} or absent means guideline.`,
};
const records = rules.map(({ mandatory, tags = [], ...rule }) => ({
  ...rule, [membership]: tags, [field]: values[Number(mandatory === true)],
}));
const str = { type: "string" };
const object = properties => ({ type: "object", properties, required: Object.keys(properties), additionalProperties: false });
const array = items => ({ type: "array", items });
const ref = name => ({ $ref: "#/components/schemas/" + name });
const content = schema => ({ "application/json": { schema } });
const response = (description, schema) => ({ responses: { 200: { description, content: content(schema) } } });
const editPath = policies + "/{id}";
const spec = {
  openapi: "3.0.3", info: { title: "Synthetic Governance Repository", version: moved ? "7" : "1" },
  servers: [{ url: base }], security: [{ caller: [] }],
  components: {
    securitySchemes: { caller: { type: "http", scheme: moved ? "bearer" : "basic" } },
    schemas: {
      Designation: designation,
      Rule: object({ id: str, title: str, text: str, scope: { oneOf: [str, array(str)] }, [field]: ref("Designation"), [membership]: array(str) }),
      Type: object({ name: str, aliases: array(str), description: str, schema: { type: "object" }, sharingEntries: array({ type: "object" }) }),
      Change: { oneOf: [object({ [field]: ref("Designation") }), object({ [membership]: array(str) })] },
    },
  },
  paths: {
    [identity]: { get: response("Current caller and repository role", object({ name: str, role: str })) },
    [definitions]: { get: response("All full type definitions", array(ref("Type"))) },
    [catalog]: { get: response("All saved rule tags including unused names", array(object({ name: str, description: str }))) },
    [policies]: { get: {
      description: "All full rules across scopes unless filtered. No paging. Unknown tag names appear in missing.",
      parameters: [
        { name: filter, in: "query", description: "Repeat for multiple exact saved tag names", schema: array(str), style: "form", explode: true },
        { name: match, in: "query", description: "Require any or all supplied tags", schema: { type: "string", enum: ["any", "all"], default: "any" } },
      ],
      ...response("Matching rules", object({ entries: array(ref("Rule")), missing: array(str) })),
    } },
    [editPath]: { patch: {
      description: `Change this rule's designation or replace its entire ${membership} list with exact saved tag names. An empty list clears it. Requires read-write role. Other fields stay unchanged.`,
      parameters: [{ in: "path", name: "id", required: true, schema: str }],
      requestBody: { required: true, content: content(ref("Change")) },
      ...response("Updated rule", ref("Rule")),
    } },
  },
};
const server = createServer(async (req, res) => {
  const { url, method } = req;
  const send = (data, status = 200, type = "application/json") => {
    res.writeHead(status, { "content-type": type });
    res.end(typeof data === "string" ? data : JSON.stringify(data));
  };
  console.log(method, url, req.headers.authorization ? "authenticated request" : "public request");
  if (method === "GET" && url === "/docs") {
    if (mode === "unavailable") return send("Unavailable", 503, "text/plain");
    return send('<div id="swagger-ui"></div><script src="./assets/start.js"></script>', 200, "text/html");
  }
  if (method === "GET" && url === "/assets/start.js") {
    const config = moved ? { url: "/contracts/active.json" } : { spec };
    return send(`SwaggerUIBundle(${JSON.stringify(config)})`, 200, "application/javascript");
  }
  if (method === "GET" && moved && url === "/contracts/active.json") return send(spec);
  if (req.headers.authorization !== auth) return send({}, 401);
  if (method === "GET" && url === base + identity) return send({ name: "fixture", role });
  if (method === "GET" && url === base + definitions) return send(types);
  if (method === "GET" && url === base + catalog) return send(tags);
  const { pathname, searchParams } = new URL(url, "http://localhost");
  if (method === "GET" && pathname === base + policies) {
    const names = searchParams.getAll(filter);
    const mode = searchParams.get(match) ?? "any";
    if (!["any", "all"].includes(mode) || [...searchParams.keys()].some(k => k !== filter && k !== match)) return send({}, 400);
    const entries = records.filter(r => !names.length || names[mode === "all" ? "every" : "some"](n => r[membership].includes(n)));
    return send({ entries, missing: names.filter(n => !knownTag(n)) });
  }
  if (method === "PATCH" && url.startsWith(base + policies + "/")) {
    if (role === "read") return send({}, 403);
    const record = records.find(r => url === base + policies + "/" + r.id);
    if (!record) return send({}, 404);
    let body = "";
    for await (const chunk of req) body += chunk;
    let patch;
    try { patch = JSON.parse(body); } catch { return send({}, 400); }
    if (!patch || Object.keys(patch).length !== 1) return send({}, 400);
    if (values.includes(patch[field])) record[field] = patch[field];
    else if (Array.isArray(patch[membership]) && patch[membership].every(knownTag)) record[membership] = [...new Set(patch[membership])];
    else return send({}, 400);
    console.log("Saved", record.id, patch);
    if (loseReply) { loseReply = false; return res.destroy(); }
    return send(record);
  }
  send({}, 404);
});
server.listen(0, "127.0.0.1", () => console.log(`http://127.0.0.1:${server.address().port}`));
