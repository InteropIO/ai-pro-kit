# Assistant frontends

Use for frontend selection, integration, customization, or diagnosis. Begin with the AI Integration index and shared retrieval procedure already linked by the module.

## Choose an ownership model

Search the current framework introduction, io.Assist capabilities, AI Web overview, and template guidance to compare packaged io.Assist, an editable source-owned assistant, and a custom AI Web UI. Preserve the project's React/Angular choice. Prefer the least ownership needed for the requested change; establish whether documented configuration, prompts, styling, or surrounding layout suffice before proposing a fork.

For a fork, explain ongoing source ownership and the absence of automatic upstream synchronization. For new source, use [scaffolding](scaffolding.md). For an existing application, integrate within its conventions; do not replace it with a starter. Inspect an editable application's provenance and affected components before changing it, retaining the public contracts it consumes.

## Find the relevant contracts

| Question | Search the fetched index, then inspect |
| --- | --- |
| React embedding | io.Assist React component, configuration, examples; props, style entry point, peers, mount lifecycle |
| Angular embedding | io.Assist Angular/NG component, provider, configuration, examples; bootstrap validation, dynamic input, styles |
| Infrastructure versus active user | Static/dynamic configuration, session identity, backend headers, prompt shapes and defaults |
| Custom experience | AI Web factory/configuration/API/examples; agent, thread, tool, resource, context, and MCP App responsibilities |
| Streaming and persistence | AI Web plus Agent Protocol; run/message/tool correlation, event reduction, abort/terminal cleanup, history and resource ownership |
| Optional behavior | Relevant MCP, context, Code Mode, MCP Apps, or capability-flow guidance; load only what the task needs |

Read exact component syntax and configuration from the matching framework pages. Do not transpose React props into Angular providers or use an example version as a compatibility rule. Establish the backend contract through [backend integration](backends.md) when connectivity or protocol behavior matters.

## Implement and diagnose by boundary

Locate platform initialization, assistant lifetime, infrastructure configuration, active-user configuration, and the backend connection. Prove minimal agent discovery before adding optional layers. For a custom UI, design run/thread state and message/tool correlation before rendering streams; compare raw events with local state transitions and handle cancellation, late events, and teardown using the current contract.

For bootstrap or blank UI, inspect framework errors, package styles/assets, container dimensions, remounting, and configuration validation before changing backend code. For missing agents or history, trace the actual origin/prefix, authentication, user/resource/agent/thread identity, persistence, and UI filters. A successful stream does not prove persistent history; local rendered messages do not establish stored history.

For missing tools, compare the actual MCP discovery result with host toggles, provenance, duplicate names, and UI state using [MCP integration](mcp.md). For tool traces, distinguish frontend execution from server results before changing the reducer. For missing context or interactive UI, follow the corresponding module workflow only after identifying that boundary.

Claim a cause from the first observed failing boundary, supported by current documentation. Do not hide a protocol defect with UI state changes or describe private packaged internals as supported extension points. Choose validation for the changed behavior and report unobserved backend or io.Connect interactions.
