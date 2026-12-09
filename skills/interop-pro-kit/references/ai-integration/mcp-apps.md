# MCP Apps

Use for interactive tool results, custom host rendering, third-party MCP UI, or lifecycle diagnosis. Find MCP Apps overview, MCP Core tool types, and AI Web configuration/API/examples in the current AI index. Read the selected sources before claiming support or writing configuration.

## Separate the layers

Identify the server that publishes the tool/resource, the MCP client advertising UI capabilities, the AI Web or other host, the rendering surface, the sandbox proxy, and the guest application. io.Assist supplies a packaged host experience; a custom UI must establish which lifecycle responsibilities it implements. Verify the current division of responsibility rather than treating a visible tool call as proof that UI hosting is complete.

For the built-in workspace preview/builder, read [Workspace Widget](workspace-widget.md). For isolation infrastructure or proxy transport failures, read [Sandbox Proxy](sandbox-proxy.md). These are separate task branches; neither is a substitute for the complete MCP App flow.

## Retrieve the end-to-end contract

| Concern | What to locate and verify |
| --- | --- |
| Server resource | Which system/static/dynamic tool kinds support UI resources; resource representation across process boundaries; metadata and MIME contract |
| Availability | Registration timing, constant/variable/dynamic lifecycle, URI ownership/collisions, non-UI-client behavior |
| Client | Negotiated UI capability, actual tool list and resource-read result, server identity |
| Host | Inline/workspace display modes, defaults, Desktop requirements, instance creation, messages, state and teardown |
| Notifications | Response-generation lock, save/load state and acknowledgment, close requests, tool-call correlation |
| Isolation | Proxy location, guest-frame boundary, messaging/handshake, security constraints |

Do not copy a tool-support matrix, URI construction rule, notification inventory, or configuration schema into the project from memory. Read them from the relevant current sections. Distinguish the MCP Core-specific resource contract from a third-party server's tool implementation. For a third-party server, verify compatible metadata, capability negotiation, resource access, and host behavior instead of requiring it to use MCP Core.

## Implement and diagnose

Prove tool/resource availability at the actual client before rendering. Inspect returned metadata, resource content type, negotiated capability, host configuration, proxy loading, display-mode prerequisites, and app-created/message/close evidence. Trace arguments and results into the guest and user actions back to the host. Check registration disappearance and URI collisions when resources are intermittently absent.

For an app that renders but loses state or stays locked, compare the documented notifications with host/guest traffic and storage keyed to the correct tool call. For duplicate windows or broken thread switching, inspect instance lifecycle before adding custom recreation. Preserve the sandbox boundary; rendering server-provided HTML directly into the trusted host is not a repair.

The documentation retrieval rule prohibits HTML documentation, not the runtime HTML resources that MCP Apps exist to render. Runtime inspection remains task-scoped and uses the user's authorized environment. Use [frontend guidance](frontends.md) or [MCP diagnosis](mcp.md) when evidence identifies that owner; report unobserved UI and platform behavior explicitly.
