# Engineering

Use official documentation to answer product questions and carry platform/application work through implementation, inspection, and maintenance.

For questions about the Interop Experience Hub, start with the [Hub guide](../experience-hub.md); it supplies the complete operating knowledge without requiring external Hub documentation.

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

Follow the [shared documentation procedure](../documentation.md) before every product answer, decision, or action. Start with the index in the relevant product guide, then retrieve the required Markdown. This procedure also serves AI Integration; freshness, URL provenance, bounded failure recovery, and Markdown-only access have one maintained home.

## Develop and inspect

Consult the [Experience Hub](../experience-hub.md) before choosing practical architecture, implementation, customization, deployment, upgrade, maintenance, or diagnostic approaches. Its lessons can reveal alternatives, pitfalls, and validation needs. Use current topic descriptions to choose what to read; the guide owns navigation, evidence interpretation, and failure handling. Narrow product definitions and exact API questions need Hub exploration only when practical experience matters.

Read [Governance & Customization](../governance-customization/index.md) before schema, exchange-pattern, action-contract, or organization customization decisions. Its application-contract workflow retrieves current rules/types using the target server’s live Swagger definition and direct HTTP; do not ask users to choose technical conventions already decided by their organization. Build using documented mechanisms, register and launch where available, then inspect interactions against those definitions. Use [AI Integration](../ai-integration/index.md) for AI functionality. Verify tools/templates before use; distinguish static implementation evidence from observed runtime behavior.

## Current availability

Documentation discovery and guidance for fetching the local Hub's Markdown are supplied; actual Hub reachability depends on the host. Platform/service discovery, registration, deployment, launch, inspection, and validation automation remain unavailable. Report unavailable execution and unverified outcomes.
