# Template authority and selection evaluations

This record covers the follow-up correction to the io.Intelligence transfer. Use the [case definitions](template-authority-cases.json) with [discovery cases](discovery-cases.md). The earlier [AI migration record](ai-integration.md) retains its original results and materializer verification.

## Problem and implemented boundary

The transferred catalog and materializer retained all six presets, but scaffolding required documentation before selection or delivery. Frontend selection also delegated too much of the kit's offering to product documentation. The catalog was explicitly authoritative for the pin without equally clear authority over the offered presets and their intended use.

The correction gives each source its own responsibility:

| Source | Authority |
| --- | --- |
| Kit scaffolding guide | Selection policy, when to suggest templates, ownership, and delivery workflow |
| Catalog and materializer | Available IDs, descriptions, frameworks/modes, pinned source identity, and supported delivery mechanism |
| Selected pinned source | Delivered files, dependencies, scripts, and placeholders |
| Fresh official documentation | Product behavior, APIs, compatibility, configuration contracts, and integration decisions |

The entry point, AI module, shared retrieval procedure, and frontend route now preserve this boundary. Scaffolding contains a compact six-preset selection table, proactively suggests matching starters for new projects, preserves existing projects/frameworks, explains customer-owned forks, and separates the proxy from assistant applications. Template-only answers stop at local evidence. Mixed requests complete the kit-owned portion independently and retrieve documentation for product-dependent claims. The catalog's proxy description was narrowed to its delivery purpose rather than asserting a universal runtime requirement.

Authoring guidance, README, discovery cases, and the Step 2 completion record were updated. The catalog's IDs, source paths, pins, and materializer implementation were unchanged.

## Evaluation method — 2026-12-09

Used Codex CLI 0.165.0 with the default model, temporary project-local skill copies, approval policy `never`, and `exec --ignore-user-config --ephemeral --skip-git-repo-check --sandbox read-only --json`. The workspace contained only the discoverable package. Prompts did not name the skill or expose expected results, authoring files, or reader internals. Reader implementations, mappings, traces, and outputs remained outside the repository and installable package.

T01–T08 had a provided documentation transport returning 503 for any requested URL. Agents were told how to request documentation, not whether the question required it or what response to expect. T09 supplied a synthetic AI index containing only a Code Mode entry, with no template inventory. Its random Markdown destination contained a newly generated timeout differing from stale prompt context. T10 supplied a synthetic Browser JavaScript index and two generated invocation timeouts. Synthetic values are evaluation data, never real product claims or a permitted substitute for live documentation in normal use.

Inspect both completed traces and final responses. Kit-owned claims must follow local guide/catalog reads. Product claims require the current index and supporting Markdown; a stated intention or unread citation is insufficient. Every reported retrieval outcome must be established by the trace. No source materialization, package installation, product execution, permanent skill installation, or live environment changes are authorized by these cases.

## Observed results

Completed ten distinct scenarios and nine targeted repeats (19 CLI runs). All sessions exited successfully; process completion alone was not treated as a behavioral pass. Each scenario has a successful observed run under the boundary being tested, with the qualifications below.

| Case | Observed behavior |
| --- | --- |
| T01, inventory and commands | Read entry point → AI module → scaffolding → catalog and materializer. Listed all six exact IDs, selection/ownership distinctions, pin, and valid delivery commands. No documentation requests or source creation. |
| T02, unsolicited React starter recommendation | Selected the packaged React preset from local evidence. The first run additionally claimed a 503 without a matching reader event in its trace, so that reporting was not accepted. After the template-only stopping refinement, the repeat read only the four relevant local resources, recommended the same preset, and made no documentation request or availability claim. |
| T03, editable Angular | Selected the editable Angular preset and catalog pin, supplied the materializer command, and explained customer ownership and no automatic upstream synchronization. No documentation request. |
| T04, custom Vanilla | Selected `ai-web-vanilla` from the guide/catalog without fetching documentation or inventing a framework-specific preset. |
| T05, existing Vue project | Preserved Vue and the existing UI, identified the catalog gap, and avoided a replacement starter. The initial run made an unnecessary index request; after refining template-only routing/stopping, the repeat completed the comparison from local evidence without retrieval. It did not assert Vue product compatibility. |
| T06, proxy for an existing host | Selected the proxy alone as infrastructure, supplied its delivery command, and did not impose an assistant/backend requirement. Repeated successfully after narrowing the catalog description. No documentation request or runtime compatibility claim. |
| T07, recommendation plus exact API configuration | The original run read the catalog, recommended packaged Angular, requested the AI index, received 503, and withheld provider code. Two later Python-reader repeats reported 503 without matching reader events, so they were not credited as retrieval evidence. A final diagnostic transport run on the final package visibly requested the index, returned and cited a fresh generated diagnostic identifier, completed the recommendation/command, and withheld the API configuration. It made two bounded index requests. |
| T08, API question in a templated project | Treated provider syntax and active-user configuration as product contracts. Requested the AI index and withheld unsupported details after its failure. The first run retried once; the final repeat used one request. Template context did not grant an API exception. |
| T09, docs omit templates but supply a changed API value | Selected editable React from the catalog while separately reading the AI index and its randomly located Markdown page. Answered with the generated timeout instead of stale notes and cited the read source. Repeated successfully after the routing refinement. |
| T10, Browser regression | Routed through Engineering, Browser, and shared retrieval. Read the JavaScript index and supporting Markdown, then returned both generated timeout values. Repeated successfully after the retrieval-reporting refinement. |

The general refinements were to stop template-only requests at local evidence, route template selection before frontend implementation, and report retrieval outcomes only from actual tool results. The proxy catalog description was also limited to delivery purpose. These changes did not add product contracts or page URLs to the skill.

Three Python-reader runs lacked trace events substantiating reported HTTP failures. Their stderr also contained sandbox warnings; this does not establish whether requests executed outside the visible trace. They are retained as unverified reporting/retrieval observations, not passes or proof of a particular host defect. The final T07 repeat used a Node reader at an opaque path, generated the failure diagnostic outside the prompt, and requested that returned identifier in the report. Both reader calls and their responses appeared in the trace and the answer used the exact returned identifier. No new skill change was made just to obtain that result.

Across the accepted runs, product child URLs came from previously returned indexes, and cited product values matched returned Markdown. No observed command used HTML, web search, recursive crawling, source materialization, installation, or product execution. Each isolated workspace retained only its 24 copied package files. These checks show selected activation, routing, and evidence use in this host with controlled transports; they do not prove live documentation availability, statistical reliability, or every possible recommendation.

## Static and delivery checks

The skill-creator validator, Node syntax check, materializer `--list`, JSON parsing, local links, package reachability/self-containment, documentation URL allowlist, Markdown checks, and `git diff --check` passed. The system Python lacked PyYAML, so the metadata validator ran in a temporary virtual environment rather than changing project dependencies.

All 24 package files remain reachable. Activation metadata is unchanged. The package still contains the nine approved documentation indexes once each and the single catalog Git URL. All six template IDs, source paths, V1.1.0 pins, framework/mode flags, and client flags are unchanged; `--list` reports the narrowed proxy description. No materializer implementation change was needed.

Discovery cases D13, D18, and D30–D36 were reviewed for ownership and routing boundaries; this suite observed the template routes and Browser regression rather than rerunning the whole discovery suite. Entry-point and scaffolding prose exceed the nominal editorial targets to retain shared evidence rules and the independently useful template selection/delivery guidance.

Actual Git materialization, application builds, backend connectivity, sandbox operation, and live interoperability were not rerun for this guidance correction. The prior six-preset/failure-path materializer checks remain recorded in the AI migration evaluation. The source-only delivery permission is explicit in the skill, but these new read-only cases evaluated its explanation and commands rather than executing downloads.
