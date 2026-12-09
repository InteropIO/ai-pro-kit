# Official template scaffolding

Use to list, compare, recommend, or materialize official starters. Suggest a matching template for a new application even when the user has not asked for one. Preserve framework/ownership choices and existing projects.

## Use the owning source

This guide owns selection, ownership, and delivery policy. The [catalog](template-catalog.json) owns available IDs, descriptions, framework/mode, source paths, and pins; the [materializer](../../scripts/materialize-template.mjs) implements delivery. Read and cite these resources. For template-only questions, stop at this local evidence without fetching documentation or adding unobserved availability caveats. Documentation absence or omission of a template does not block explanation, recommendation, or unchanged-source materialization.

The selected pinned source establishes delivered files, dependencies, scripts, and placeholders. Product APIs, features, compatibility, configuration, and runtime behavior still require fresh documentation. For mixed requests, complete the kit-owned portion and withhold only unsupported product claims or changes. Read [frontend](frontends.md) or [proxy guidance](sandbox-proxy.md) for those integration questions.

## Choose and suggest a preset

Read the current catalog before naming a deliverable or pin. Use these selection rules:

| Template ID | Suggest when |
| --- | --- |
| `io-assist-react-packaged` | A new React app should consume the published assistant package with minimal assistant-source ownership. |
| `io-assist-angular-packaged` | The same package-based delivery is wanted in Angular. |
| `io-assist-react-editable` | A React app should retain io.Assist as its base and the developer explicitly accepts ownership of its assistant source. |
| `io-assist-angular-editable` | The same source-owned delivery is wanted in Angular. |
| `ai-web-vanilla` | A new framework-free app should own its custom assistant UI using AI Web. Do not substitute it for another framework. |
| `mcp-apps-sandbox-proxy` | A host needs a separately served MCP Apps proxy and has no suitable deployment. Suggest it alongside an app or for an existing host, never as the assistant itself. |

Prefer packaged delivery when it fits. Suggest editable delivery when io.Assist remains the desired base but configuration is insufficient; verify that product claim before asserting it. For substantially different UX, discuss custom AI Web without changing frameworks. Explain catalog gaps instead of inventing presets. Ask only for unresolved choices affecting selection. Explain the tradeoff; comparisons do not authorize creation.

Editable output is a one-way, customer-owned fork with no automatic upstream synchronization. Packaged starters continue consuming published dependencies. The proxy is infrastructure and has no assistant-backend startup requirement of its own.

## Use the bundled delivery capability

Use the materializer, preserving the catalog pin even if a documentation example names another tag. Report contract mismatches before product-dependent changes.

Resolve `<skill-directory>` to this Pro Kit's directory containing `SKILL.md`:

```bash
node <skill-directory>/scripts/materialize-template.mjs --list
node <skill-directory>/scripts/materialize-template.mjs --template <template-id> --target <path>
```

Node.js 18 or newer and Git are required; retrieval needs network access. Listing downloads nothing. Use separate absent or empty targets for the selected app and any proxy. On failure, report the error without substituting a branch, preset, or generated approximation.

## Materialize and inspect

1. Run the materializer for the selected ID; it stages source and records provenance. Do not inspect or retrieve unselected source unless the user requests source comparison.
2. Inspect the delivered manifest, lockfile, instructions, source, placeholders, scripts, and port. Discover commands there instead of inventing a build script or port.
3. Before assistant startup, resolve `AGENT_SERVER_URL` from project/environment evidence and verify Agent Protocol integration through current docs. Materialization and a declared build can precede connectivity; never invent an endpoint or silently retain a required empty placeholder.
4. When MCP Apps matter, resolve `SANDBOX_PROXY_URL` through a real deployment or the proxy preset and verify current display-mode/platform requirements. Missing proxy configuration need not block unrelated work.
5. Install, build, and customize as requested, using project-native tooling and fresh documentation for product-dependent work.

Keep `.io-intelligence-template.json` unless the user requests removal. It records source, tag, path, selection, framework, mode, and time; inspect dependencies for package versions.

## Match validation to the result

The script does not install, build, start, register, or validate applications. Use [Engineering](../engineering/index.md) for io.Connect registration/launch. Report checks performed and observed backend, proxy, and io.Connect behavior; a successful build or listening server does not prove interoperability.
