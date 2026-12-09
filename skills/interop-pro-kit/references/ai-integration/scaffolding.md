# Official template scaffolding

Use for a new official application or MCP Apps proxy. Fetch the AI index and current template/delivery guidance before selecting or materializing source. Read [frontend guidance](frontends.md) when choosing packaged, editable, or custom ownership; read [proxy guidance](sandbox-proxy.md) for supporting infrastructure.

## Use the bundled delivery capability

The [catalog](template-catalog.json) and [materializer](../../scripts/materialize-template.mjs) are execution resources, not documentation mirrors. The catalog records the official Git source and pinned tag. Preserve that source identity; do not substitute a branch, override the pin, or approximate a failed retrieval with generated files. Use the catalog for the exact deliverable revision; a tag in a documentation example does not override it. Check current API guidance against the selected source and report material contract mismatches before dependent changes.

Resolve `<skill-directory>` to this Pro Kit's directory containing `SKILL.md`:

```bash
node <skill-directory>/scripts/materialize-template.mjs --list
node <skill-directory>/scripts/materialize-template.mjs --template <template-id> --target <path>
```

Node.js 18 or newer, Git, and network access are required. Listing does not download source. Read the catalog before promising delivery. Select one application preset: packaged or editable io.Assist for React/Angular, or custom Vanilla AI Web. The separate sandbox-proxy entry is infrastructure; select it alongside an app or for an existing host when needed. It is not an assistant and does not require an agent backend. A template retrieval failure must be reported without substituting a branch or reconstructing source.

## Materialize and inspect

1. Establish the requested framework/ownership and an absent or empty target. Existing-project integration does not require a replacement starter.
2. Run the materializer for the selected ID. It retrieves the selected template directory, stages it, and records provenance. On failure, report the command/error and stop template-dependent work; do not inspect or retrieve unselected template source.
3. Inspect the materialized manifest, lockfile, instructions, framework configuration, source, environment placeholders, scripts, and port. Discover commands from those files; do not invent a build script or assume a development port.
4. For assistant templates, locate `AGENT_SERVER_URL` and establish a valid Agent Protocol backend from supplied or project evidence before startup. Materialization and a declared build can proceed without connectivity; never invent an endpoint or silently leave a required placeholder empty.
5. When MCP Apps are requested, resolve any `SANDBOX_PROXY_URL` through a real deployment or the proxy template. Check its current display-mode/platform prerequisites. Missing proxy configuration need not block unrelated application work.
6. Install, build, and customize as the task requires, using project-native tooling and freshly retrieved public contracts. Keep secrets in the project's intended local configuration.

Keep `.io-intelligence-template.json` unless the user requests removal. It records source, tag, path, selection, framework, mode, and time; inspect actual dependencies for package versions rather than assuming the provenance records them. Editable source remains customer-owned without automatic upstream merges.

## Match validation to the result

The script does not install dependencies, start/build applications, register them, or validate behavior. Use [Engineering](../engineering/index.md) to establish the actual platform registration/launch flow for an io.Connect client. A listening web server or successful build does not prove interoperability. Report checks performed and whether backend, proxy, and io.Connect behavior were actually inspected.
