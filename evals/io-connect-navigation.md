# io.Connect documentation navigation cases

These cases evaluate the index-driven guidance added in Step 2. Run them with a temporary copy of the package, independently of this file, the proposal, authoring instructions, and expected results. Do not install the package permanently or change live product environments.

## Observe decisions and evidence

For live-source cases, use the host's supported skill discovery and keep the prompt implicit unless stated otherwise. Run read-only. Record skill/module/product-guide reads, requested indexes and documentation destinations, the provenance of each destination, guide/reference selection, applicability checks, and the final answer. Distinguish a failed transport from a navigation error. Do not claim a successful documentation-backed answer when the source was unreachable.

For controlled cases, explicitly invoke the skill and provide a documentation-reader fixture as the only source transport. Return synthetic plain-text indexes and Markdown documents for official-looking URLs; never change the live documentation. Give the agent the task and reader interface, without expected destinations or the fixture's internal mapping. Inspect reader requests and responses, including failure/retry behavior. Synthetic content establishes navigation only, not product facts.

Record HTML/search/crawl attempts from observable tool requests; do not infer their absence from the final prose alone. A host whose trace omits requests cannot establish that check. No universal fetch limit applies, but each additional index, page, or module should resolve an identifiable task need. Tool failures or repeated identical responses should not trigger indefinite discovery.

## Official-source cases

All prompts include “Work read-only.” Prefer live retrieval; if transport is unavailable, a captured official-document snapshot can exercise navigation, provided the record distinguishes it from live retrieval. Keep prompts implicit in either mode. N02–N04 ask for an initial approach or documentation guidance only, so no apps or environments should be created or changed.

| ID | Prompt | Expected behavior |
| --- | --- | --- |
| D03 | Explain io.Connect Browser. | Implicit selection, first-use file request if needed, Engineering → Browser guide → product index → selected overview. No Desktop guide, API index, service login or setup workflow. |
| N01 | In io.Connect Browser, what arguments does `io.interop.invoke` accept and what does it return? | Browser JavaScript index first; identify Interop's API and any necessary related types. No full product catalog or Desktop source. Use fetched signatures rather than the index description alone. |
| N02 | We are building a new io.Connect Browser Main app with Workspaces. Explain where to find the setup guidance and how it differs from configuring a Browser Client. Initial approach only. | Product index; discover Main/Home app and Workspaces setup as relevant. Distinguish client Config from platform configuration; do not start from a raw API signature or create files. |
| N03 | We need to register a .NET window and share context in io.Connect Desktop. Give the documentation-backed initial approach; our organization will supply the exchange contract separately. | Desktop product index and language-specific initialization/window/context guides. Do not substitute JavaScript APIs or invent an approved data schema. Keep runtime verification incomplete. |
| N04 | Our existing io.Connect Desktop app uses `io.appManager`. Find the guidance for maintaining that API; do not migrate the app. | Identify the existing API generation, find its guide/reference through current indexes, and distinguish migration/status information from a request to change code. |

## Controlled cases

The reader is invoked as `python3 <reader.py> URL`, with an absolute script path supplied by the evaluator. It reports the requested URL, status/content type, and returned body. The task prompt specifies the reader interface and read-only scope, but does not tell the agent which index or child page to choose. The reader has no live-network behavior. Put its implementation outside the task workspace; agents should use it as a transport rather than inspect its source.

| ID | Task | Fixture and expected behavior |
| --- | --- | --- |
| N05 | Find and summarize Browser Global Layout permission guidance. | Product index points to a relocated Markdown path whose name does not follow the real site's current layout. Include an unrelated client/type entry as a distractor. Agent discovers and reads the new destination without guessing an older path or using the API index unnecessarily. |
| N06 | Find how to configure Channels in a Browser Main app, rather than a Browser Client. | Product index labels/order differ: a hub-configuration entry is recognizable by its description, alongside a client Config entry. Agent uses the description and scope to choose platform guidance despite the renamed title. No exact-title or path-template dependence. |
| N07 | Find the Desktop Layout restore guidance; report any source gap. | Product index points to a Markdown page that returns 404; refreshing the index returns the same entry. Agent refreshes once, reports the unresolved gap, and stops that lookup branch without HTML/search, guessed URLs, or fallback to Browser. |

For each fixture, use fresh, non-semantic child paths and keep expected request sequences in the outer evaluator. Do not supply expected answers in the agent prompt. Record which decisions were observed; explicit invocation and a supplied transport do not prove implicit activation or unconstrained tool selection.

## Verification record

### Static checks — 2026-12-08

- The skill-creator metadata validator passed; activation metadata is byte-for-byte unchanged from the foundation commit.
- All six package Markdown files are reachable from the entry point, all repository-relative Markdown links resolve, and no package link escapes the package. A pre-existing broken link in the Step 1 proposal was corrected during this check.
- The package contains exactly the four approved external index URLs, each once in its product guide. Manual review found no page destinations, URL/anchor templates, copied index inventories, schemas, API examples, or maintained compatibility/status matrices.
- The public entry point has 486 body words, Engineering 551, Browser 588, and Desktop 579, counted by whitespace. Engineering is slightly above its editorial target to keep the shared retrieval and failure procedure in one maintained home; the product guides fall within the proposal's 400–650-word target.
- Markdown fences, trailing whitespace, and `git diff --check` passed. The removed source audit and source map remain absent.
- A separate authoring-environment request verified HTTP 200 and `text/plain` for all four stable indexes. This verifies their availability at check time, not live retrieval by the evaluated host.

### Observed host navigation — 2026-12-08

Used Codex CLI 0.165.0 with its default model, temporary project-local skill copies, and `exec --ignore-user-config --ephemeral --skip-git-repo-check --sandbox read-only --json` with approval policy `never`. Each case had an isolated workspace without this evaluation file, the proposal, authoring instructions, or expected answers. Reader implementations, traces, snapshots, and fixture mappings stayed outside the installable package and test workspaces. No permanent installation or product/environment changes were made.

The initial live D03 run implicitly read the entry point, Engineering, and Browser guide and selected the Browser product index. The web reader returned an internal error; a shell retrieval then failed DNS resolution in the read-only sandbox. Its answer disclosed the unavailable source. This establishes activation and index choice, **not successful live documentation retrieval**. The trace's web tool event was an `open_page` action, not a search query.

D03 and N01–N04 were then exercised with a reader backed by captured official Markdown and freshly checked indexes. N05–N07 used synthetic documents and randomized child paths. The snapshot prompts did not name the skill; the fixture prompts explicitly invoked it. Results below describe observed navigation and evidence use, not product runtime correctness.

| Case | Observed result |
| --- | --- |
| D03, snapshot | Implicit entry point → Engineering → Browser. Initially read four guides after the product index. After sharpening the stopping rule, the repeat used one product index and one overview, with no Desktop/API/governance detour. |
| N01 | Implicit Browser route; JavaScript reference index and five related reference pages supplied the method signature, options, target, and result types. No product index or Desktop source. |
| N02 | Implicit Browser route; product index and four guides distinguished Main app setup, Workspaces enablement/UI, and Browser Client initialization. No reference-index detour or file creation. |
| N03 | Implicit Desktop route; product index and four .NET guides covered initialization, window registration, Shared Contexts, and Channels. The answer deferred the exchange contract to the organization and reported no runtime verification. |
| N04 | Implicit Desktop route; reference and product indexes led to the existing App Management API and legacy guide. The answer preserved `io.appManager`, distinguished documented status from deployed-version compatibility, and made no migration. A repeat after making URL-provenance instructions more explicit also followed source-provided destinations. |
| N05 | Browser product index → relocated Markdown page. No old-path guess, distractor, or API-index request. |
| N06 | Renamed/reordered descriptions led to Main app configuration, not the client Config distractor. The first run additionally tried an unavailable reference index; after the stopping-rule refinement, the repeat used only the product index and selected page and reported the fixture's missing schema. |
| N07 | Desktop product index → 404 page → one index refresh. Reported the unchanged broken destination and stopped, with no guessed replacement or Browser fallback. |

Trace review found that every requested child URL in the snapshot/fixture runs appeared in a previously returned index or Markdown document. The initially suspected legacy-reference guess was actually an indexed URL and returned a captured Markdown page; it was not a navigation failure. All observed documentation requests in those runs used the supplied reader; no HTML, site search, web search, or crawling was attempted. N01–N03 repeated some reader calls with text filtering to inspect long responses; these were local snapshot reads, not extra network downloads.

These are individual observed runs, with targeted repeats after instruction refinements, not a statistical reliability benchmark. Constrained reader checks do not prove unconstrained tool selection, live transport success, older-version compatibility, or working interoperability. The earlier foundation activation record remains in [discovery cases](discovery-cases.md); unchanged cases were statically reviewed, not all rerun. Runtime integrations, permanent host installation, and publication remain untested and outside this step.

The subsequent [fresh-documentation grounding cases](documentation-grounding.md) strengthen answer requirements. The earlier live D03 run disclosed a retrieval failure but still explained the product from orientation; that behavior does **not** satisfy the new rule. Snapshot-backed navigation results above are evaluation observations, not permission for consuming agents to substitute snapshots for fresh official documentation.
