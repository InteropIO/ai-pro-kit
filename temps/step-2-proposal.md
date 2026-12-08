# Step 2 proposal — io.Connect documentation discovery

Status: the io.Connect portion was approved and implemented on 8 December 2026. See the [implementation verification record](../evals/io-connect-navigation.md) for checks, observed navigation, and transport limitations. The approved design follows.

The subsequent freshness requirement makes fresh official documentation mandatory for every product answer, decision, and action, including simple questions. See [grounding evaluations](../evals/documentation-grounding.md) for this refinement and its observed checks.

The remaining product guides were added in the subsequent implementation for io.Manager, io.Insights, io.Bridge, and Application Adapters. See [service and adapter evaluations](../evals/services-adapters-navigation.md). The design below records the original io.Connect scope; the package now maintains eight approved entry points across the five parts of Step 2.

## 1. Intended result

Prepare an agent to use the current official io.Connect documentation efficiently. The skill supplies a small conceptual foundation, explains the purpose of the documentation indexes, and teaches the agent how to turn its task into focused documentation requests. The indexes supply the current destinations.

The installable guidance will contain **only four external documentation URLs**, all stable indexes supplied by the product owner. It will contain no page-specific documentation URLs, URL construction patterns, copied index inventories, or fixed section/anchor maps. The same restriction applies to examples and supporting skill resources.

Official documentation remains the primary and only source of truth for product behavior. The skill provides enough vocabulary and context to recognize the information needed; API signatures, examples, configuration schemas, defaults, commands, compatibility, and support status remain in the documentation. Organization definitions and production experience retain their separate roles established in [kit-info.md](../kit-info.md).

This proposal covers io.Connect Browser and io.Connect Desktop. io.Manager, io.Insights, io.Bridge, and application adapters remain later parts of Step 2. io.Connect-side connection guidance may be discovered when relevant, without implying coverage of those products. Native io.Connect client libraries are included; adapter products remain separate.

## 2. The four maintained entry points

| Product | Stable entry point | What the agent should expect | When to use it |
| --- | --- | --- | --- |
| io.Connect Browser | [Product documentation index](https://docs.interop.io/browser/llms.txt) | Product orientation and a directory of guides with titles, descriptions, and Markdown destinations: platform/client setup, capabilities, UI customization, configuration, deployment, troubleshooting, tutorials, and release information. | Questions about concepts, setup, enablement, implementation approach, configuration, or operation. |
| io.Connect Browser | [JavaScript API reference index](https://docs.interop.io/browser/reference/javascript/llms.txt) | A generated JavaScript/TypeScript reference directory organized by API namespace, with entries for API objects, interfaces, types, and their Markdown pages. | Exact API members, parameter/return types, configuration types within the indexed library, and related type definitions. |
| io.Connect Desktop | [Product documentation index](https://docs.interop.io/desktop/llms.txt) | Product orientation and a directory of architecture, language-specific app integration and capability guides, platform configuration, customization, seed-project tooling, delivery, diagnostics, testing, and release information. | Product behavior, platform construction, application integration in the relevant language, configuration, and operations. |
| io.Connect Desktop | [JavaScript API reference index](https://docs.interop.io/desktop/reference/javascript/llms.txt) | A generated JavaScript/TypeScript reference directory organized by namespace and type, including separately named API generations where documented. | Exact JavaScript API contracts and types for the chosen platform/library generation. It is not a native-SDK reference. |

These are directories into the documentation, not complete manuals. Read their navigation context, headings, entry labels, descriptions, and links to select the next source. An index description can identify a candidate; consult the selected page before relying on detailed product behavior.

The guide/reference distinction is durable. Exact category names, entry counts, page titles, namespaces, and destinations are discovered from the current index rather than frozen in the skill. The API index can be the first request for a narrow signature/type question; there is no requirement to retrieve both indexes for every task.

## 3. What the agent needs to understand before fetching

The earlier documentation review remains useful as the basis for this preparation. Its purpose is to identify concepts that change how an agent searches and interprets documentation. The former page inventory and source map are removed from the proposal's deliverables and dependencies.

### Browser orientation

Teach the distinction between the **Main app / Browser Platform**, which owns platform setup and coordination, and **Browser Client apps**, which participate through client libraries. Introduce the **Home App** as a platform/UI starting-point concept, and **Workspaces** as a separate subject with setup, UI, and runtime API concerns.

An agent should recognize the following questions and search vocabulary without treating them as permanent index headings:

| Task | Questions and concepts to take to the live index |
| --- | --- |
| Build or customize the platform | Main app, Browser Platform, Home App, initialization, platform configuration, UI components, plugins, interception. Is the change platform-wide or inside a client? |
| Integrate an application | Browser Client, the app's framework, initialization, app definitions, instances, preferences. How does this app join the environment and become launchable? |
| Share information or actions | Shared Contexts, Channels, Interop, streams, Intents, FDC3. Which mechanism implements the organization's intended workflow? |
| Compose or restore the user environment | Windows, IFrames, Workspaces, Workspace context, Layouts, permissions. Is the missing piece setup, visual composition, persistence, or API use? |
| Deliver, maintain, or diagnose | Requirements, security, CLI/templates, deployment, upgrades, logging, developer tools, release notes. Which runtime/library version and browser constraints matter? |

The product index leads to platform setup and configuration guidance; the JavaScript index describes its indexed client/API surface. An arbitrary type named `Config` is not automatically the Main app's configuration contract. Confirm the owning library and scope before using it. Browser connection to Desktop and running an app inside Desktop are also distinct situations to resolve through the current documentation.

### Desktop orientation

Introduce the installed **Desktop platform**, its **Gateway**, **app definitions and stores**, **running app instances**, and **client libraries**. Distinguish application integration from platform construction and distribution through a **seed project**. System settings, app definitions, client initialization, customized system apps, and build-project modifications are different change surfaces.

| Task | Questions and concepts to take to the live index |
| --- | --- |
| Integrate an app | The actual language/framework, client initialization, application definition, process/window registration, instances. Does the task involve web code, a native client, or a headless process? |
| Implement interoperability | Shared Contexts, Channels, Interop methods/streams, Intents, FDC3, Pub/Sub where relevant. Find the capability's language-specific guide as well as its conceptual model. |
| Manage windows and saved state | Window management, groups, Workspaces, window/Workspace context, Layouts. Which object and persistence scope is involved? |
| Configure or customize the platform | Gateway, system configuration, app stores, Launcher/Launchpad, services, interception, notifications, search, themes, system apps. Which configuration or extension owns the behavior? |
| Build, deploy, test, or maintain | Seed project, components, modifications, CLI, packaging, signing, updates, OS support, testing, diagnostics, version support. Distinguish build-tool requirements from runtime requirements. |

The product index is the entry point for .NET, Java, VBA, Delphi, Dash, Blazor, C Exports, and other documented client technologies. Select what the current index actually documents; never infer JavaScript feature parity or synthesize a corresponding native-reference path.

### Shared distinctions

Give these terms a brief navigation meaning once in Engineering: **Shared Contexts** concern shared state; **Channels** concern user-selected groups sharing data; **Interop** concerns callable methods and streams; **Intents** concern resolving a requested action to a handler. Distinguish an app definition from a running instance, a window from a Workspace, a saved Layout from live context, and preferences from shared workflow data. Detailed semantics and suitability must be checked in the selected product documentation.

Use the organization contract before selecting schemas, exchange patterns, or exposed actions, and use it again during validation. Shared terminology does not establish interchangeable behavior across Browser/Desktop, languages, operating systems, or API generations. The skill should teach agents to discover current/legacy and experimental status in the docs rather than preserve a version or status table of its own.

## 4. Proposed package structure

Keep the public entry point and three modules. Replace the former ten page-routing maps with two product-specific documentation guides:

```text
skills/interop-pro-kit/
  SKILL.md
  references/engineering/
    index.md
    io-connect/
      browser.md
      desktop.md
```

The two product guides implement the Browser/Desktop split described below.

| Maintained home | Responsibility |
| --- | --- |
| Public entry point | Existing activation, module routing, shared source roles, and governance/evidence principles. Update availability wording after implementation. |
| Engineering module | Shared concept distinctions, the documentation retrieval procedure, and conditional links to the product guides. Retain the implementation/inspection loop and honest tool availability. |
| Browser guide | Browser preparation, the two Browser index links, their different purposes, and compact task-to-question/search-vocabulary guidance. |
| Desktop guide | Desktop preparation, the two Desktop index links, their different purposes, and compact task-to-question/search-vocabulary guidance. |

The normal reading path is **entry point → Engineering → relevant product guide → selected live index → relevant Markdown documentation**. A narrow question takes that path without starting a build workflow. A comparison or genuine cross-platform dependency can require both product guides; ordinary tasks should not load both by default.

Keep the entry point around 350–500 body words and Engineering around 300–500. Aim for roughly 400–650 words per product guide, using concise tables where helpful. These are editorial targets. The conceptual preparation above is the proposed coverage, not text to copy wholesale or an exhaustive capability catalog.

Store each stable URL once, in its product guide. Shared retrieval rules have one home in Engineering. Add further resources only when an independently useful task needs substantial guidance; the removal of page catalogs removes the current justification for ten separate files. The installed package must not depend on this proposal or repository research artifacts.

## 5. Index-driven documentation workflow

### Select a question and an index

Use the request, conversation, and project to establish product, role, technology, and relevant versions. Ask only when an unresolved distinction changes the approach. For unbranded interoperability work, establish the platform without assuming io.Connect. A general conceptual question does not require organization onboarding.

Translate the task into the next information need: for example, “How is this capability enabled?”, “Where is this setting owned?”, “What does this method accept?”, or “Which SDK guide applies?” Select the product index for behavior/setup or the JavaScript reference index for an exact API/type question. Fetch the relevant current index for the task; do not begin with a remembered page URL.

### Read and select within the index

Read the index's orientation and structural headings, then search its fetched text for the task's concepts, language, or symbol. Compare candidate entries using their descriptions and surrounding category/namespace. A common title such as “Overview”, “JavaScript”, or “API” is insufficient without that context.

Use synonyms and adjacent concepts when terminology differs. If an expected label is absent, inspect the relevant broader category and current descriptions. Treat the skill's vocabulary as starting clues, not an exact-match lookup table or a promise that a heading exists. Never derive paths from titles or depend on entry order, slug patterns, or a fixed hierarchy.

Copy the chosen destination exactly from the current index. Fetch the smallest set of pages needed for the current decision. Do not fetch every matching result, both entire reference trees, all release notes, or a full documentation aggregate.

### Extract what the task needs and follow its dependencies

Within the selected Markdown, locate the relevant headings, prerequisites, setup/configuration instructions, examples, version notes, or API members. Identify the owning product/library and whether the content applies to the installed environment. A current index exposes current documentation; that alone does not establish compatibility with an older deployment.

For code work, combine guide semantics/setup with exact reference details when both are needed. A signature question can start directly in the API index, then add a guide if prerequisites are unresolved. Follow relevant type/member links: operations may belong to a nested registry, instance, Workspace, or other object rather than the top-level API page. For non-JavaScript work, select the language guide from the product index instead of treating the JavaScript reference as that SDK's contract.

Additional destinations may come from the fetched index or a task-relevant Markdown page reached through it. Follow them only to resolve a specific dependency or unanswered question. Preserve URL encoding. Learn section names from the fetched document; do not invent anchors or assume a fragment causes a partial download. Use local search or supported text-range reading to inspect a large retrieved page efficiently.

Carry the retrieved evidence into the requested explanation, code, configuration, or diagnostic step. Cite the actual documentation pages used in the task response where appropriate. Those dynamically discovered citations do not become permanent skill URLs. Installed declarations/configuration help establish the actual environment; surface conflicts with documentation rather than silently switching versions or API generations.

### Keep retrieval bounded and Markdown-only

For every new question or resumed work session, freshly retrieve the relevant index and supporting Markdown before product-dependent answers, decisions, or changes. Reuse those reads only while completing the current request with unchanged context. Training data, prior answers, cached copies, and the skill's orientation cannot substitute for fresh evidence. An index-only lookup or unread citation is insufficient. Report missing evidence and withhold the unsupported portion rather than answer from memory. Never persist discovered destinations into the skill as a new catalog or use an old audit as its fallback directory.

Fetch the four plain-text indexes and Markdown documentation only. Do not use web search, HTML documentation, site-search endpoints, or autonomous crawling. Ignore HTML search links or `Source` markers even if they appear in an index or Markdown document. Resolve a needed HTML-style cross-reference through the relevant current index to its Markdown destination; do not fetch HTML or guess a replacement suffix as an intermediate step. Check response type/content and do not follow redirects into HTML.

If an index is unavailable, state that the authoritative directory cannot be reached and continue independent work supported by available evidence. If a selected page fails, refresh its index once and look for the current matching entry. If the refreshed index still points to a failing page, or no applicable Markdown source supplies the needed information, report the specific gap and stop that lookup branch. Do not substitute another platform, language, unsupported version, or HTML.

The four stable entry points let documentation reorganizations flow through to consumers without editing the skill. They do not guarantee that every published destination or required detail will always be available; bounded recovery and honest evidence handling remain necessary.

## 6. Example behaviors to validate

These are information-seeking examples, not fixed page titles or stored routes.

| Request | Expected discovery and use |
| --- | --- |
| “Explain io.Connect Browser.” | Fetch its product index, identify the current product overview, and answer at the conceptual level. No API index or setup loop is needed. |
| “Add our React research app to Browser.” | Use the Browser product index to locate client/framework initialization and app-definition guidance. Establish the organization contract before selecting its data-exchange mechanism. Fetch reference types only as implementation requires. |
| “Build a Browser platform with Workspaces.” | Recognize Main/Home app setup versus Workspace setup/UI/API concerns; use the live product index to locate the relevant combination. Do not treat a client `Config` type as platform setup. |
| “What arguments does this Browser Interop method accept?” | Start with the Browser JavaScript index; select the correct namespace/interface and inspect the method and relevant types. Add a guide only if its prerequisites or semantics remain unclear. |
| “Our Browser Global Layout does not restore all windows.” | Discover Layout setup, permissions/compatibility, and API guidance through the current indexes. Keep the Browser scope and use runtime evidence before claiming a diagnosis. |
| “Register a .NET window and share context on Desktop.” | Locate the native initialization, window-registration, and Shared Contexts guides through the Desktop product index. Apply organization definitions; do not substitute JavaScript implementation details. |
| “Update an app using an older App Management API.” | Establish installed versions and discover the applicable API generation from the current product/reference indexes. Do not silently migrate it. |
| “Package our Desktop platform for macOS.” | Locate seed-project delivery, signing, and OS requirements from the product index. Fetch the next guide only when it resolves a concrete build/deployment dependency. |
| “Does this deployment support an FDC3 feature?” | Discover product-specific compliance and version evidence. Keep current documentation, deployed versions, and missing evidence distinct. |
| A documentation page has moved or been renamed. | Follow its new destination from the fetched index without editing the skill; adapt to changed labels using context and descriptions. |

## 7. Approved implementation and acceptance scope

Approval covers only this io.Connect portion of Step 2:

1. Add the two compact product guides with the four stable index URLs and the preparation described above.
2. Update Engineering with the shared discovery workflow and product-guide routing. Update the public entry point's availability statement and the repository README; preserve activation scope and the other modules' responsibilities.
3. Extend repository-level authoring guidance to preserve index-only external entry points and task-specific Markdown discovery. Keep evaluation artifacts outside the installable skill package.
4. Extend [discovery cases](../evals/discovery-cases.md) with index selection, interpretation, dependency following, freshness/failure handling, and adaptation to documentation changes.
5. Validate metadata, relative links, self-containment, the four allowed external documentation URLs, and the absence of page URLs, path templates, copied catalogs, or maintained version/status matrices in the new guidance.
6. Run isolated, read-only host navigation checks and inspect traces of local reads and external requests. Report activation, static navigation, and observed source selection separately.

Review existing cases **D02–D03, D08–D10, D12, D19–D20, and D24** for affected io.Connect behavior. Preserve later-product boundaries in D04–D06, AI Integration boundaries in D13–D18, and negative activation cases D21–D23.

Include a controlled navigation evaluation where an index points to a relocated document, another where labels/order change but descriptions still identify the right entry, and a failure case where refreshing the index does not repair the destination. Use isolated fixtures rather than modifying live documentation. These checks directly test whether the agent depends on the live directory instead of memorized locations. They test navigation, not product correctness or live-host activation.

Success means selecting the correct product and guide/reference index, extracting the task-relevant evidence, following only necessary dependencies, and using it in the answer or proposed action. Inspect traces for guessed URLs, HTML/search/crawl requests, unnecessary index/page reads, version confusion, and unsupported claims. Do not impose a universal fetch count on compound tasks. A simple conceptual question should normally need one product index and a selected guide; a precise type question should normally need one API index and the relevant reference entries.

No crawler, documentation mirror, persistent URL cache, refresh automation, CLI wrapper, product/runtime integration, permanent skill installation, or publishing is included. Documentation about a tool establishes where to learn its use; it does not establish that the tool is installed or that the kit supplies runtime automation.

Maintain the skill when a stable entry point, a product distinction, or the discovery method changes. Routine page moves and documentation updates should be handled by the live indexes. Revisit guidance when observed navigation failures show that its preparation is insufficient, without accumulating page-specific exceptions.

## 8. Proposal revision checks (before implementation)

- Rechecked all four stable indexes: each returned HTTP 200 with `text/plain`; inspected their current structure and the guide/reference distinction.
- Removed the former source-map and source-audit files and their links/dependencies from the proposal.
- Checked that this proposal contains exactly the four allowed external URLs, that local Markdown links resolve, and that no page-specific documentation URLs or path templates remain.
- Reviewed the proposed reading flow against the existing discovery cases and product responsibilities; checked Markdown structure and whitespace.
- Kept that revision confined to the proposal and removal of the two requested research files. The installable skill package was unchanged at that stage.

No host activation/navigation evaluation, CLI execution, or live interoperability test was performed during that proposal revision. The prior broad documentation review informed the conceptual preparation; it is not a continuing URL inventory or evidence of behavior under the revised guidance. Implementation checks are recorded separately above.
