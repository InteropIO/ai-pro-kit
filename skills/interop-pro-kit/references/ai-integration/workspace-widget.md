# Workspace Widget

Use for the built-in workspace preview/builder tool, its configuration, or its host interactions. If the underlying interactive-resource flow is unclear, first use [MCP Apps](mcp-apps.md); do not load unrelated frontend or backend workflows.

## Find the widget-specific evidence

Search the current AI index for Workspace Widget capability guidance, package reference/examples, and the MCP Core system-tool contract. The widget package, server tool, host, and sandbox proxy have distinct ownership. A generic MCP App that works does not prove the widget is configured; a configured widget does not prove that the intended client can host it.

Read current enabling/default behavior, required HTML resource source, accepted provider shape, client capabilities, Workspaces API requirements, and supported preview/builder modes before implementing. Retrieve exact input/output schemas and mode defaults from the tool reference. Do not infer them from the tool name or from a remembered screenshot.

## Inspect configuration and delivery

Locate the actual server system-tool configuration and package version. Establish how widget HTML is obtained, whether by the documented package export or an existing served resource. Check server validation and resource registration before diagnosing UI code. Verify that the client querying this server advertises the required capability and has the platform APIs needed for the chosen workflow.

Follow the current package examples when choosing imports or serving resources; confirm any package asset/export against installed evidence. For proxy deployment, use [Sandbox Proxy](sandbox-proxy.md). For workspace API or application-registration requirements, use [Engineering](../engineering/index.md) and the actual host's guide.

## Diagnose the user's interaction

Distinguish these checkpoints: tool discovery, resource read, rendering, preview/builder behavior, user edits, workspace creation, state restoration, and close. Capture the selected mode and tool-call identity as well as server configuration and client capabilities.

When a widget renders but remains unlocked during generation, reopens empty, or fails to close, retrieve its custom-notification contract and compare both directions of traffic with host state handling. Inspect where state is stored and how the host correlates it across thread switches. Do not assume a custom MCP-UI-capable host automatically provides io.Assist-equivalent lifecycle behavior.

Validate the requested workflow against actual platform evidence. A resource successfully fetched or a preview shown does not establish that a workspace was created correctly. Preserve organization definitions when proposing or creating workspace content and report unavailable platform observations.
