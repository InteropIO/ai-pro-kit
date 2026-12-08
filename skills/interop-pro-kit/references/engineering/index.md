# Engineering

Use official documentation to answer product questions and carry platform/application work through implementation, inspection, and maintenance.

## Identify the work

Use available context to identify the platform, application or platform responsibility, technology, workflow, and relevant versions. Ask only when an unresolved distinction changes the approach; do not assume io.Connect for unbranded interoperability work.

Read the guide for the responsibility being investigated before retrieving documentation:

| Product or responsibility | Guide |
| --- | --- |
| io.Connect Browser platform/apps | [Browser](io-connect/browser.md) |
| io.Connect Desktop platform/apps | [Desktop](io-connect/desktop.md) |
| io.Manager provisioning, stores, administration, client/REST APIs | [Manager](manager.md) |
| io.Insights telemetry and instrumentation | [Insights](insights.md) |
| io.Bridge service and cross-machine connections | [Bridge](bridge.md) |
| Third-party application integration through io.Connect adapters | [Application Adapters](adapters.md) |

Route by the feature's owner, not its host alone: Manager client APIs belong under Manager and platform/app telemetry under Insights, even when exposed through an io.Connect app. Read host-platform or other guides only for actual dependencies or comparisons. Keep conceptual questions scoped to explanation.

## Recognize the concepts

Shared Contexts concern shared state; Channels concern user-selected groups sharing data; Interop concerns callable methods and streams; Intents concern resolving an action to a handler. Distinguish app definitions from instances, windows from Workspaces, saved Layouts from live context, and preferences from shared workflow data. Use these clues to find documentation, not as implementation contracts.

## Discover authoritative documentation

1. For each new question or resumed work session, freshly fetch the appropriate index and supporting Markdown before answering, choosing an implementation, or making product-dependent changes. Frame the next question: concept/setup, configuration ownership, SDK behavior, or exact API/type. Prior conversation, cached documents, and remembered URLs do not satisfy this requirement.
2. Read its orientation and headings; search the fetched text by concept, language, or symbol. Compare descriptions and category/namespace context. If labels differ, broaden the vocabulary; do not depend on fixed titles, order, or hierarchy.
3. Before each request beyond the maintained entry points, verify its complete index/Markdown URL appears in the fetched index or a document reached from it; copy it exactly. Discover any additional reference index this way and check its library scope. If output is truncated, inspect the relevant portion before selecting. Read the needed sections, prerequisites, examples, and version/status notes. Confirm product, library, language, and deployed-version applicability; current documentation does not guarantee older-version compatibility.
4. Stop when the question is supported; an overview need not expand into its individual features. Add guides, reference entries, or linked types only for unresolved dependencies. Follow relevant Markdown links reached from the index; preserve encoding and discover headings from the page. Never construct paths or anchors. Search within large retrieved pages; a fragment need not reduce the response.
5. Ground each product claim or change in the fetched page content and cite its exact Markdown URL. For a retrieval failure, link only the exact attempted index or Markdown URL, never a guessed homepage or HTML alternative. Fetching an index alone, attaching an unread citation, or retrieving unrelated pages is insufficient. Reuse fresh reads while completing the current request with unchanged context; fetch again for follow-up questions, resumed work, or changed versions. Never persist discovered destinations into the skill.

Fetch plain-text indexes and Markdown only. Check response content/type; do not follow redirects into HTML. Do not use web search, HTML/site-search endpoints, full-site aggregates, or recursive crawling. Ignore HTML `Source` markers; resolve needed HTML-style cross-references through the current index without guessing suffix replacements.

If a page fails, refresh its index once and look for the current entry. If it still fails, an index is unavailable, or needed details are absent, report the gap and stop that lookup branch. Answer only the portions supported by freshly retrieved evidence; withhold dependent changes. Continue independent work; never fill missing details from training data, stale knowledge, another platform/language/version, or HTML.

## Develop and inspect

Read [Governance & Customization](../governance-customization/index.md) before schema, exchange-pattern, action-contract, or organization customization decisions. Establish the environment, build using documented mechanisms, register and launch where available, then inspect interactions against the same definitions. Use [AI Integration](../ai-integration/index.md) for AI functionality. Verify tools/templates before use; distinguish static implementation evidence from observed runtime behavior.

## Current availability

Documentation discovery covers the products above. Platform/service discovery, registration, deployment, launch, inspection, validation automation, and Experience Hub access are not supplied; report unavailable execution and unverified outcomes.
