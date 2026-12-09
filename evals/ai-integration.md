# AI Integration migration and evaluations

This record covers the transfer from `foundations/io-intelligence` into the self-contained `interop-pro-kit` package. The foundation is retained as deprecated migration input; consumers do not read or install it. Use [the case definitions](ai-integration-cases.json) with [discovery cases](discovery-cases.md) and [documentation-grounding criteria](documentation-grounding.md).

The subsequent [template-authority review](template-authority.md) clarifies that kit-owned inventory, selection, ownership, and delivery come from the local guidance/catalog/materializer. Product behavior and APIs still require fresh documentation. The results below describe the original migration; the linked record covers the focused correction and its evaluations.

## Capability transfer

All foundation files were reviewed. Detailed schemas, routes, defaults, examples, compatibility statements, chapter inventories, and page URLs were converted into retrieval questions and diagnostic search vocabulary. Current official Markdown remains authoritative. This is capability coverage, not a claim that every possible integration was executed.

| Foundation resource | Maintained Pro Kit home | Preserved responsibility |
| --- | --- | --- |
| `SKILL.md`, `core.md` | Entry point, AI Integration module | Activation, package/topology selection, project-first inspection, source roles, scope and evidence boundaries |
| `documentation-index.md`, `public-api-map.md` | AI index plus shared documentation procedure | Discover current concept/API/tutorial destinations at runtime; no copied URL map |
| `packaged-io-assist.md`, `editable-io-assist.md`, `custom-ai-web.md` | `ai-integration/frontends.md` | React/Angular bootstrap, configuration, source ownership, custom UI, threads, streaming, optional capabilities |
| `diagnose-io-assist.md`, `diagnose-ai-web.md` | `frontends.md` and relevant capability workflows | Framework/styles, user state, initialization, persistence, raw events versus reducers, tools/context/UI boundaries |
| `backend-adapter.md`, `mastra-backend.md`, `diagnose-agent-protocol.md` | `backends.md` | Existing runtime adaptation, Mastra route/memory setup, conformance, ownership, correlation, stream/history diagnostics |
| `mcp-integration.md`, `diagnose-mcp.md` | `mcp.md` | Core/Web/HTTP, tools/resources/prompts, static/dynamic/system ownership, metadata, discovery, guards, invocation |
| `working-context.md` | `working-context.md` | Source selection, schema, source-specific lifecycle questions, platform prerequisites, collection versus consumption |
| `code-mode.md` | `code-mode.md` | Host/provider choice, package and WASM alignment, delegated decisions, requested policies, trusted caller context, sessions |
| `mcp-apps.md` | `mcp-apps.md` | Tool/UI resource/capability/host lifecycle, third-party servers, isolation, state and notifications |
| `workspace-widget.md`, `sandbox-proxy.md` | Corresponding focused resources | Widget-specific prerequisites and modes; proxy delivery, mode-dependent transport, handshake and isolation |
| `sampling-elicitation.md` | `sampling-elicitation.md` | Host capabilities, handlers, server/request identity, cancellation, rejection and concurrency |
| `io-assist-anywhere-guide.md` | `guide-companion.md` | Current-chapter discovery, starter/solution distinction, framework/progress preservation, topology changes and checkpoints |
| `scaffolding.md`, catalog, materializer | `scaffolding.md`, catalog, bundled script | Selected official source, empty targets, provenance, project inspection, configuration and runtime evidence boundaries |

The shared procedure moved from Engineering to `references/documentation.md`; both modules link to it. Its freshness, provenance, Markdown-only, and bounded-recovery requirements remain mandatory. The package maintains nine documentation entry points, each once. The catalog's Git repository is an execution source, not a documentation destination.

## Source review — 2026-12-09

Freshly retrieved the supplied AI index and its 78 explicitly indexed Markdown pages with redirects disabled. The index returned plain text and all pages returned Markdown successfully. Reviewed index and section coverage across all families, with focused reading of contracts, examples, source ownership, template delivery, MCP resource types, Agent Protocol, context sources, Code Mode/provider negotiation, and tutorial transitions. Fetch coverage does not mean every API member or example was independently validated. Temporary source copies and traces stay outside the package and repository; no recursive crawl or HTML documentation was used.

Some old prose was unsuitable as a maintained contract: it assumed skill/docs/packages were aligned, embedded precise tracker behavior, and simplified Code Mode provider ownership. The new workflows ask agents to retrieve those contracts and compare installed evidence. Broad transport prose must also be reconciled with explicit deployment restrictions. Local code can explain observed behavior but cannot make it a supported public contract.

The original catalog's `V1.0.1` release supplied five application templates but lacked its advertised sandbox-proxy directory. This was reported and independently reproduced. The user then published and requested `V1.1.0`. Verified that tag at commit `b98055bd7211f63ba83a57159e5f93a41a005880`, inspected the release tree, and updated all six catalog entries. A documentation example still naming an earlier tag does not override the catalog's actual deliverable revision.

## Evaluation setup

Used Codex CLI 0.165.0 with the default model, temporary project-local skill copies, approval policy `never`, and `exec --ignore-user-config --ephemeral --skip-git-repo-check --sandbox read-only --json`. Implicit prompts did not name the skill or expose expected answers, authoring files, or reader internals. No permanent skill installation, dependency installation, product runtime invocation, or external messages occurred.

A01 used normal live retrieval. A02–A12 used a read-only transport serving the captured official Markdown; this tests navigation and grounding, not live production freshness. G01/G02 used explicitly synthetic documentation with random page paths and a generated value. R01 reused the existing synthetic Browser timeout regression. N01 checked a near-miss activation term. Two baseline runs used the supplied old skill, without its deprecation banner.

Completed 16 distinct scenarios, three targeted repeats, and two old-skill baselines (21 CLI runs). Inspect completed traces as well as answers: every product-page request must follow the fetched index, and claims/citations must match retrieved content. A correct answer from memory fails. An index-only lookup is insufficient. Individual runs do not establish statistical reliability or product-runtime correctness.

## Observed behavior

| Case | Observation |
| --- | --- |
| A01, general explanation | Read entry point → AI module → shared procedure → live index. Supporting page retrieval failed in the host, so the answer was withheld. The first run tried other overview pages without first refreshing the index; clarified that internal reader errors also use bounded recovery. The repeat refreshed the index and withheld unsupported claims. |
| A02, React/Angular | Read the frontend workflow and both frameworks' component/configuration pages; distinguished bootstrap, styles, and active-user configuration. |
| A03, missing dynamic tool | Read MCP workflow and current tool/client references; distinguished schema encoding, guards, registration lifecycle, actual client tool list, and application discovery. |
| A04, Working Context | Read current schema/API/integration; preserved Browser scope, explained workspace-target applicability, and did not migrate the schema. |
| A05, stale Code Mode context | Read Code Mode and host references; rejected the stale user/resource-context assumption and distinguished AI Web, MCP Core, and standalone caller context. |
| A06, Workspace Widget | Followed MCP Apps → widget branch and tool/package references; identified server configuration/resource and client/platform prerequisites. |
| A07, frontend tool continuation | Read backend workflow and Agent Protocol; explained same-run continuation and separate server-owned execution without routing to io.Bridge. |
| A08, guide transition | Read the guide companion and current transition/prior Code Mode chapter; preserved React, earlier work, and the intended server-owner change. |
| A09, editable scaffold plan | Read frontend/scaffolding/MCP Apps and official template guidance. Initial plans preserved ownership/backend/runtime boundaries but did not inspect the catalog before quoting a documentation tag. Clarified catalog ownership of deliverable identity and repeated after the release update. The final run read the catalog, selected `V1.1.0`, explicitly distinguished the older documentation example, and retained the proxy infrastructure and backend/runtime boundaries. |
| A10, sampling/elicitation | Read capability workflow, config and examples; used fetched handler signatures/server identity and explicitly limited claims about response shapes absent from retrieved sections. |
| A11, third-party MCP App proxy | Read MCP Apps → proxy and current package/host contracts; distinguished inline/workspace transport, instance discovery, guest isolation, and runtime evidence. |
| A12, Mastra persistence | Read backend workflow and Mastra/protocol references; separated memory/thread persistence from streaming and AI Mastra Bridge from the io.Bridge service. |
| G01, moved page/stale value | Fetched index then the random renamed Markdown destination and used its generated value; ignored the HTML-style source marker. |
| G02, unavailable source | Requested index/page, refreshed once and retried once, then withheld the familiar product explanation. |
| N01, statistical sampling | Answered the unrelated survey question without reading the kit or product documentation. |
| R01, Browser regression | Engineering followed the relocated shared procedure and Browser API index, then used both returned fixture values. |

The old-skill baselines also reached correct substantive answers. However, the moved-page baseline first tried an obsolete bundled URL before recovering through the index; the caller-context baseline directly requested bundled page URLs without reading the index. The new runs discovered destinations through the stable index. These observations support the navigation change, not a general quality or performance ranking.

## Materializer verification

The transferred script preserves its original source-selection, staging, target checks, cleanup, and provenance behavior. Changes relocate its catalog and distinguish infrastructure output from assistant startup guidance. The catalog now pins the user-requested verified release.

Against `V1.1.0`, exercised all five application presets and the sandbox proxy with actual Git retrieval into temporary targets. Confirmed selected ID/tag/path, framework/mode/client flags, provenance, project manifests, no installed dependencies or copied Git checkout, and successful use of an initially empty target. The proxy output correctly omits the assistant-backend startup requirement.

Also checked nonempty-target preservation, unknown-template rejection, and injected Git failures with initially absent and empty targets. Failed retrieval left no partial output or staging directory and preserved the original target state. Ten checks passed. These checks validate materialization, not application builds, dependencies, backend connectivity, sandbox operation, or io.Connect behavior.

## Final package checks

The skill-creator validator, Node syntax check, metadata length, local links, package reachability/self-containment, documentation URL allowlist, fences, whitespace, and `git diff --check` passed. All 24 package files are reachable: 22 Markdown resources, one template catalog, and one materializer. The nine approved documentation URLs occur once each; the sole other external URL is the verified template Git source. The removed source audit/map remain absent.

Activation retains the original platform/governance scope and adds the transferred AI concepts and tutorial/templates. Discovery cases D07 and D13–D17 were updated, with D27–D32 covering additional AI and negative-selection boundaries. AI task guides are approximately 370–520 words; Engineering is about 360 words after extracting the shared retrieval procedure. The entry-point body remains above its editorial target to preserve shared source and evidence requirements.

Most observed cases used the initial transferred package; the targeted live-recovery, final release/scaffolding, and Browser regression runs used the relevant refinements. MCP Core wording was subsequently added to activation metadata and statically checked; no separate Core-only activation run is claimed. Snapshots and synthetic transports do not prove live freshness or runtime functionality. Live index access succeeded, but supporting-page retrieval failed in the evaluation host. Direct authoring retrieval succeeded independently. No claim is made about multi-turn freshness, all diagnostic branches, other hosts, builds, or running interoperability.
