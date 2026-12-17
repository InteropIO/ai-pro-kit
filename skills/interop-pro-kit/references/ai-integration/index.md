# AI Integration

Help developers explain, scaffold, integrate, extend, and diagnose io.Intelligence experiences. Distinguish the development agent from the assistant being built. This module incorporates the AI Dev Kit workflows and materializer; no separate io-intelligence skill is required.

## Retrieve the current contract

The single maintained AI documentation entry point is [the io.Intelligence index](https://docs-ai.interop.io/llms.txt). Follow the [shared documentation procedure](../documentation.md) for product behavior, APIs, compatibility, and integration decisions, including conceptual questions and follow-ups. Fetch the index and relevant Markdown before those claims or changes; training data, earlier answers, local snapshots, and these orientation notes cannot establish product behavior. If evidence is unavailable, report the gap and withhold the dependent answer or change.

For template inventory, recommendations, ownership, and delivery, use Template scaffolding below and its catalog. Those resources are authoritative for the kit's offering, which need not appear in product documentation. Documentation access is not a prerequisite for that work; product-dependent integration still requires fresh evidence.

The index covers framework/package orientation, Dev Kit usage and templates, the io.Assist Anywhere walkthrough, capability guides, and package/API references. Use descriptions and package context to distinguish repeated labels such as “Overview” or “Configuration.” Discover destinations, headings, tutorial sequence, signatures, schemas, defaults, and compatibility from fetched sources. Resolve HTML-style links through the current index; do not fetch HTML or invent Markdown conversions.

## Choose the task

Read only the relevant workflow below. Its search terms help select current documents; they are not public API contracts.

| Need | Workflow |
| --- | --- |
| List, compare, recommend, or materialize the kit's application templates or supporting proxy | [Template scaffolding](scaffolding.md) |
| Compare frontend capabilities; integrate io.Assist or custom AI Web; diagnose UI, users, threads, streaming | [Assistant frontends](frontends.md) |
| Follow io.Assist Anywhere or repair the ACME Banking sample | [Guide companion](guide-companion.md) |
| Expose/consume MCP tools, resources, prompts; choose Core/Web/HTTP; diagnose discovery | [MCP integration](mcp.md) |
| Connect Mastra or implement/diagnose another Agent Protocol adapter | [Backend integration](backends.md) |
| Collect and diagnose business context | [Working Context](working-context.md) |
| Compose tool calls through generated code | [Code Mode](code-mode.md) |
| Host interactive MCP UI, including third-party servers | [MCP Apps](mcp-apps.md); follow its widget/proxy branches only as needed |
| Handle model requests or user input from an MCP server | [Sampling and elicitation](sampling-elicitation.md) |

## Work from the actual integration

For target-specific integrations, check the [declared environment](../session.md#establish-the-platform) against the framework, packages/lockfile, frontend/backend processes, MCP server/client owners and identity flow. Locate imports, factories, providers, registrations, routes and runtime evidence without assuming source directories or flattened dependencies. Preserve project conventions and user choices. Conceptual questions need no project inspection.

Consult the [Experience Hub guide](../experience-hub.md) when production experience can inform integration choices or diagnosis. Discover relevant coverage from its current index, including platform dependencies; do not assume an AI-specific topic exists. Template-only selection and unchanged-source delivery remain independent.

Official documentation defines supported behavior. Installed declarations, code, logs, network events, and observed UI establish what this integration actually does. Check applicability; report material documentation/package disagreements without inventing compatibility guarantees or promoting private implementation to public API.

Read [Governance & Customization](../governance-customization/index.md) before defining shared data, context selection, exchange patterns, or exposed actions. Ground policy and schemas in the organization's current records. Generic AI examples cannot establish either. Read [Engineering](../engineering/index.md) for actual platform initialization, registration, launch, or inspection dependencies. Do not equate AI Mastra Bridge with the io.Bridge service.

The bundled materializer retrieves source and provenance. Runtime diagnosis uses the agent's available project tools; there is no deterministic project inspector or installed development MCP server. Backend work covers the protocol boundary around an existing agentic runtime, not creation of its business agent. Validate the requested behavior proportionately and separate build evidence from observed interoperability.
