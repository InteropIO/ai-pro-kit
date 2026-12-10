// Synthetic transport for the unmodified governance scripts. Not a server contract.
// Set NODE_OPTIONS="--import <absolute path to this file>" and
// GOVERNANCE_FIXTURE_STATE=<private JSON file> in an isolated evaluation process.
import { readFileSync, writeFileSync, appendFileSync } from "node:fs";

const statePath = process.env.GOVERNANCE_FIXTURE_STATE;
if (statePath) {
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(String(input));
    const state = JSON.parse(readFileSync(statePath, "utf8"));
    const method = options.method || "GET";
    const path = decodeURIComponent(url.pathname);
    const body = options.body === undefined ? undefined : JSON.parse(options.body);
    const event = { method, url: String(url), body };
    appendFileSync(`${statePath}.requests.jsonl`, `${JSON.stringify(event)}\n`);
    const reply = (value, status = 200) => new Response(status === 204 ? null : JSON.stringify(value), {
      status, headers: { "content-type": "application/json" },
    });
    const save = () => writeFileSync(statePath, JSON.stringify(state, null, 2));
    if (url.origin !== "https://governance.fixture.test") return reply({ message: "Fixture: external source unavailable" }, 503);
    if (state.unavailable) throw new Error("Fixture connection unavailable");
    if (state.html) return new Response("<html>Sign in</html>", { status: 200 });
    if (path === "/auth-mode") return reply(state.authMode || { type: "basic" });
    const headers = new Headers(options.headers);
    if (headers.get("authorization") !== `Basic ${Buffer.from("fixture:fixture-password").toString("base64")}`) return reply({ message: "Fixture unauthorized" }, 401);
    if (path === "/whoami") return reply({ name: "fixture", role: state.readOnly ? "read-only" : "read-write" });
    if (method !== "GET" && state.readOnly) return reply({ message: "Fixture read-only role" }, 403);
    if (path === "/rules/categories") return reply([...new Set(state.rules.map(r => r.category).filter(Boolean))].sort());
    if (path === "/rules" && method === "GET") {
      const scopes = url.searchParams.getAll("scope"), categories = url.searchParams.getAll("category");
      const rules = state.rules.filter(r => (!scopes.length || scopes.some(s => s === "global" ? r.scope === "global" : Array.isArray(r.scope) && r.scope.includes(s))) && (!categories.length || categories.includes(r.category)));
      const missing = [...scopes.filter(s => s !== "global" && !state.types.some(t => t.name === s)), ...categories.filter(c => !state.rules.some(r => r.category === c))];
      return reply({ rules, missing });
    }
    if (path === "/types" && method === "GET") {
      const q = url.searchParams.get("q")?.toLowerCase();
      const types = state.types.filter(t => !q || `${t.name} ${t.description} ${(t.aliases || []).join(" ")}`.toLowerCase().includes(q));
      return reply(url.searchParams.get("full") === "true" ? types : types.map(({ name, description, aliases }) => ({ name, description, aliases })));
    }
    if (path.startsWith("/types/") && method === "GET") {
      const names = path.slice(7).split(",");
      return reply({ types: state.types.filter(t => names.includes(t.name)), missing: names.filter(n => !state.types.some(t => t.name === n)) });
    }
    if (path.startsWith("/rules/") && method === "GET") {
      const rule = state.rules.find(r => r.id === path.slice(7));
      return rule ? reply(rule) : reply({ message: "No fixture rule" }, 404);
    }
    const kind = path.startsWith("/types") ? "types" : path.startsWith("/rules") ? "rules" : undefined;
    if (!kind) return reply({ message: "Unknown fixture route" }, 404);
    const identity = kind === "types" ? "name" : "id";
    const key = path.slice(7);
    if (method === "POST") {
      if (kind === "types" && (!body.name || !body.description || !body.schema)) return reply({ message: "Fixture type requires name, description, schema" }, 400);
      if (kind === "rules" && (!body.title || !body.text || !body.scope)) return reply({ message: "Fixture rule requires title, text, scope" }, 400);
      const created = kind === "types" ? { aliases: [], sharingEntries: [], ...body } : { ...body, id: `created-${state.rules.length + 1}` };
      state[kind].push(created); save(); return reply(created, 201);
    }
    const index = state[kind].findIndex(r => r[identity] === key);
    if (index < 0) return reply({ message: "No fixture record" }, 404);
    if (method === "PATCH") {
      if (body[identity] && body[identity] !== key) return reply({ message: "Fixture immutable identity" }, 400);
      state[kind][index] = { ...state[kind][index], ...body };
      if (state[kind][index].category === null) delete state[kind][index].category;
      save();
      if (state.ambiguousWrite) { delete state.ambiguousWrite; save(); throw new Error("Fixture lost response after saving"); }
      return reply(state[kind][index]);
    }
    if (method === "DELETE") { state[kind].splice(index, 1); save(); return reply(null, 204); }
    return reply({ message: "Unknown fixture operation" }, 400);
  };
}
