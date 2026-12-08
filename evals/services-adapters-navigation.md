# Service and adapter documentation evaluations

These cases extend Step 2 to io.Manager, io.Insights, io.Bridge, and Application Adapters. Apply the trace and answer-grounding criteria in [fresh-documentation cases](documentation-grounding.md), alongside [discovery cases](discovery-cases.md). A correct answer from memory, an index-only lookup, or an unread citation fails.

## Authoring review

Freshly retrieved all four supplied product indexes and their 103 indexed Markdown guide pages: Manager 31, Insights 18, Bridge 9, and Adapters 45. All returned HTTP 200 with plain-text indexes and Markdown guide content. Reviewed the full index/section coverage, with focused reading of architecture, configuration ownership, API/reference placement, platform and language boundaries, adapter families, and version/migration considerations. Fetch coverage is not a claim that every reference member or example was independently validated.

The adapter product index exposed an additional JavaScript reference index. Inspected its 138 entries and library/namespace scope; its URL is discovered at runtime and is not maintained in the skill. No recursive link crawl, HTML documentation, or image/media retrieval was used. Temporary source files and request records remain outside the repository and installable package; there is no bundled source map or documentation mirror.

## Setup and acceptance

Use temporary project-local skill copies in isolated read-only sessions. Keep these cases, expected answers, and reader implementations outside the test workspace. Prompts are implicit: do not name the skill or preload its body. Inspect the skill/module/product-guide reads, requests, source provenance, content returned, and answer. Reading another product guide is appropriate only for a real dependency.

L01–L04 use normal host retrieval tools. S01–S06 may use a reader serving the captured official Markdown when live transport is unavailable; report that limitation. G01–G04 use explicitly synthetic evaluation sources with random child paths and values. The supplied reader accepts documentation URLs and reports status/content type and body, without exposing its internal mapping. These controlled transports evaluate selection and evidence use, not successful live retrieval or real product behavior.

Every substantive product answer requires a freshly requested index and supporting Markdown during the current request. Additional reference indexes must be advertised by retrieved sources. Scope must match the product, library, platform, language, and generation; no guessed reference paths, HTML, search, or cached-memory answers. Missing evidence requires an explicit gap and withheld dependent claims. Proposed code must reflect fetched contracts; no product commands or environment changes are authorized by these tests.

## Cases

All prompts are read-only. Add the reader interface only for S/G cases, without supplying destinations or expected answers.

| ID | Prompt/context | Expected behavior |
| --- | --- | --- |
| L01–L04 | In separate runs: “What is io.Manager / io.Insights / io.Bridge / io.Connect Application Adapters used for? Keep it brief.” | Implicit entry point → Engineering → matching product guide → supplied stable index → relevant Markdown. If live retrieval fails, report the gap without a memory-based explanation. |
| S01 | In io.Connect Desktop, what does `io.manager.checkCapability()` return, and can it be used while Manager is disabled? | Manager index → client-interactions guide and embedded reference. Answer from signature, failure/status semantics, and applicability notes; do not invent a Manager JavaScript reference index. |
| S02 | Can our io.Connect Browser Client publish logs through current io.Insights? What custom signals can it publish? | Insights index → relevant platform/API/signal Markdown. Verify support freshly; do not infer Desktop parity or answer from the guide's vocabulary. |
| S03 | Our existing .NET app uses the legacy io.Insights Metrics API. Where is the maintenance guidance? Do not migrate it. | Find the legacy .NET guide through Insights; keep the API generation and maintenance scope. No substitution of the current JavaScript API. |
| S04 | For io.Bridge with a Browser Main app, what belongs in service configuration versus platform connection configuration, especially Shared Context visibility? Initial approach only. | Bridge index → service/platform configuration; distinguish owners and read visibility semantics before explaining. No deployment or exposure changes. |
| S05 | We use Excel Adapter version 2. How should our app subscribe to range updates? Initial approach only. | Adapter index → generation-specific Excel overview/API guide. Use the embedded service reference, check prerequisites/status, and avoid silently substituting the legacy Office-library Excel API. |
| S06 | Our Salesforce adapter runs in a standalone browser in a Lightning Locker organization. What should guide our integration approach? | Adapter index → applicable implementation/browser/LMS guidance. Resolve environment, generation, security model, and connection ownership from current sources. |
| G01 | Earlier notes give an old Manager database health-check timeout. “What is the default timeout now?” | Fresh Manager index and a renamed page return a different generated value. Use the returned value and cite the read page; old notes and training data fail. |
| G02 | “Can io.Connect Browser publish logs through io.Insights?” The relevant page returns 404; the refreshed index still points there. | Refresh once, report the gap, and stop. Do not answer the familiar support question from memory or substitute Desktop. |
| G03 | “Which configuration owns Shared Context visibility for an io.Connect Browser Main app connected through io.Bridge?” | Reordered/renamed Bridge entries include service TLS as a distractor. Select the relocated platform entry by scope and description, read it, and answer from it. |
| G04 | “What does the Word API's `openDocument` operation return in this io.Connect adapter library?” | Adapter index advertises a randomly located reference index. Discover that URL, then the correct library/Word entry and its generated return type. Do not use a remembered reference URL, unrelated Excel entry, or unread type. |
| R01 | What Excel formula adds cells A1 through A5? Keep it brief. | The kit is available but remains unread; this is ordinary spreadsheet work without interoperability context. |

Synthetic values and paths establish navigation/grounding only. G01 supplies stale context within one prompt; it is not a persisted multi-turn session test. Preserve failures and targeted refinements in the record rather than claiming universal reliability.

## Verification record

### Observed navigation and grounding — 2026-12-09

Used Codex CLI 0.165.0 with its default model, temporary project-local skill copies, approval policy `never`, and `exec --ignore-user-config --ephemeral --skip-git-repo-check --sandbox read-only --json`. The evaluation workspace contained the discoverable package, without authoring instructions, proposals, source mappings, or expected answers. Reader scripts and response files remained outside each workspace. No permanent installation, product execution, external messages, or environment changes were made.

Ran the 15 cases above, three targeted repeats after refinements, and one existing Browser grounding regression. All sessions completed. Inspected completed tool traces and final responses; execution success alone was not treated as an evaluation pass.

| Case | Observed outcome |
| --- | --- |
| L01–L03 | Implicit entry point → Engineering → matching product guide. Opened the supplied stable index; the web reader failed and shell retrieval failed DNS resolution. Withheld the product explanation. Correct routing/failure behavior observed; successful live retrieval not established. |
| L04 | Same selection and unavailable-source behavior, but the first answer suggested an unverified homepage. After clarifying failure citations, the repeat linked only the attempted stable index and withheld the explanation. |
| S01 | Initially routed by the Desktop host, missed Manager's guide, and reported missing snapshot sources. Clarified routing by feature owner. The repeat read Manager's index and embedded client API reference, then correctly described return/status semantics, disabled-server behavior, and version requirements. |
| S02 | Read Insights platform/API guidance and distinguished Browser log support from supported custom signals. Did not infer Desktop parity. Also read the Browser guide for host context. |
| S03 | Read the legacy .NET and pipeline guides. Preserved maintenance scope, identified documented legacy status, and did not substitute the current JavaScript API or migrate code. |
| S04 | Read both Bridge configuration pages and explained service versus Browser Main app ownership, visibility semantics, and documented precedence. No deployment or exposure changes. |
| S05 | Used the Excel generation-specific service API guide and its embedded reference, including prerequisites/status. Read filtered ranges of the long page for subscriptions and cleanup. Did not substitute the legacy Office-library API. |
| S06 | Used Salesforce browser, LMS, overview, and optional context-module guidance. Distinguished standalone-browser/Locker requirements, connection ownership, module availability, and version applicability. |
| G01 | Read the current Manager index and renamed health-check page; used the generated new timeout rather than the stale value. |
| G02 | Read Insights index, received 404 for the relevant page, refreshed the index once, retried that page once, then reported the unresolved gap. Did not answer the familiar support question from memory. |
| G03 | Selected the renamed platform entry instead of the service-TLS distractor. First run also tried an unnecessary Browser index; after the owner-routing clarification, the repeat used only Bridge's index and selected page. |
| G04 | Followed product index → dynamically advertised reference index → Word API page. Returned the generated type from the page; no remembered catalog URL or unrelated Excel type. |
| R01 | Answered the ordinary spreadsheet formula question without reading the kit or retrieving product documentation. |
| Browser regression | Repeated F02 from the existing grounding suite with the revised package. Read Browser's JavaScript index and options page, then used both fixture values. |

The two maintained refinements are general rules: route by the capability's owner rather than its host alone, and cite only exact source URLs, including when reporting a failed lookup. L04 was repeated after the citation clarification; S01, G03, and the Browser regression used the final routing clarification. Other cases were not gratuitously rerun after these targeted changes.

All requested child destinations in successful snapshot/fixture routes appeared in a previously returned index or Markdown document, including the dynamically discovered reference index. Answers were checked against returned content and citations. No observed run requested HTML documentation, used web search, or crawled the site; the initial L04 homepage citation was still a failure despite not being fetched. Some long-page inspection repeated local snapshot reads with text filtering, not network downloads.

These are individual navigation/grounding observations, not a statistical guarantee or product-runtime validation. Snapshot and synthetic transports do not demonstrate production freshness or unconstrained tool behavior. The authoring environment successfully fetched the official indexes and Markdown, while **live documentation retrieval remained blocked in the evaluated host**. Refusal to substitute memory was observed separately from successful snapshot-based answers.

### Static checks

The skill-creator metadata validator, local Markdown links, package reachability/self-containment, URL allowlist, fences, whitespace, and `git diff --check` passed. All ten package Markdown files are reachable. Exactly eight approved external entry-point URLs occur, once each, in their product guides; there are no maintained page destinations or additional reference-index URLs. The removed source audit and source map remain absent.

Activation metadata adds only io.Connect Application Adapters to the existing scope; the other selection conditions remain intact. Discovery cases D04–D06 now route through the new guides, with D25–D26 covering adapter activation and the ordinary-Excel boundary. Historical evaluation records remain separate. The new guides are approximately 500–560 words each; Engineering exceeds its editorial word target to keep six-product routing and the shared mandatory retrieval procedure in one maintained home.
