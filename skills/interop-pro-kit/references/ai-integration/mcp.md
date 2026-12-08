# MCP integration and discovery

Use to choose or integrate MCP Core/Web/HTTP, expose application capabilities, consume tools/resources/prompts, or diagnose connection, visibility, and invocation failures.

## Resolve ownership and transport

Search the current AI index for MCP capabilities/transports and the relevant package overview, server/client API, configuration, and examples. Establish the actual io.Connect environment, server-owning process, consuming client, and lifecycle. Check whether a server already exists before adding one.

MCP Core is the capability-model lookup; MCP Web is the Web server/client lookup; MCP HTTP is the HTTP server/session lookup. These are navigation clues, not a deployment support matrix. Verify local-user versus remote-service scope, Browser/Desktop applicability, client compatibility, sessions, and transport security from current documentation. Do not infer multi-user/cloud support from HTTP or multiple sessions. Reconcile restrictive deployment notes with broad overview language before recommending a topology.

## Match capabilities to their sources

Retrieve MCP Core tool types and API guidance for the intended owner:

| Need | Questions to resolve in current documents |
| --- | --- |
| System application/workspace search or launch | Which configuration, platform APIs, client capabilities, guards, and definition metadata are required? |
| Centrally configured method or intent | How are schemas, mappings, constant/variable availability, handler filters, and resolution represented? |
| Application-managed dynamic tool | Which registration metadata, descriptions, schema encoding, lifecycle, and guards advertise it? |
| Resources or prompts | Which client operations discover/read them, and which server owns their content? |
| Interactive result | Which tool types accept UI resources, and how do capability negotiation and resource lifecycle work? Follow [MCP Apps](mcp-apps.md). |

Read [Governance & Customization](../governance-customization/index.md) before choosing exposed contracts. A tool mapping does not establish that its underlying action exists or that it is authorized. Distinguish tool discovery from application/workspace discovery; inspect each pipeline's own metadata and filters.

## Build or diagnose in causal order

Trace owning process/platform initialization → transport → intended client connection → capability negotiation → tool construction/visibility → underlying method or intent → invocation/result. Server startup alone proves neither client visibility nor callability.

For a missing dynamic tool, inspect the real interop registration and metadata, documented schema encoding, server guard, method lifecycle, tool-list updates, and the actual consumer's discovery result. For static tools, inspect the selected availability model and mapped handler. For system tools, verify required APIs and client capabilities; [sampling and elicitation](sampling-elicitation.md) or [Working Context](working-context.md) may explain gating.

For missing apps/workspaces, inspect definitions in the connected environment, descriptive metadata, required workspace APIs, search capabilities, and guard results. For a visible but failing tool, trace input validation, selected handler, filters, timeout, output shape, and transport response. Compare host discovery with UI/LLM visibility before changing prompts.

Use [Engineering](../engineering/index.md) only for an unresolved platform registration/API dependency. Claim the first failed boundary from direct evidence and fetched behavior. These product MCP integrations do not install or authorize development-agent tools.
