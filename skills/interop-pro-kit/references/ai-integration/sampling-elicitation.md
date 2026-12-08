# Sampling and elicitation

Use when an MCP server requests model assistance or structured user input, when host handlers need implementation, or when capability-dependent tools are absent. Find the current AI Web client-capability configuration, io.Assist capability/examples guidance, and MCP Core tool types through the AI index.

## Identify the actual host

Distinguish sampling's model-assisted interaction from elicitation's user-input interaction. Verify the precise protocol and response shapes in current documentation; these are not ordinary tool calls. Establish the requesting server, connected client, advertised capability, and owning built-in or custom handler.

For packaged io.Assist, read its documented built-in and custom-handler behavior. For custom AI Web, locate the actual client configuration and UI/model handler rather than assuming an empty capability object provides a usable interaction. Verify strict capability enforcement and system-tool requirements before interpreting missing tools as registration defects.

## Implement the requested interaction

Determine which capabilities the host can actually fulfill and advertise only those. Resolve the project's user-confirmation, disclosure, authentication, and model policies before connecting a sensitive flow. Preserve existing decisions; do not silently approve requests or invent a general approval policy unrelated to the task.

Read the current success, rejection, cancellation, and error contracts before writing handlers. Tie pending state to the individual request and server identity. Keep concurrent requests isolated so one dialog or thread switch cannot answer another request. Route the user's outcome back to the originating server and clean up state on disconnect, unmount, cancellation, or error as documented.

When model assistance is required, establish which model path and context the host is authorized to use. Keep the requested parameters and server identity visible at the appropriate interaction boundary. Avoid treating a capability declaration as permission to disclose unrelated business data.

## Diagnose capability and response failures

Collect the client's actual initialization capabilities, strictness settings, registered handlers, requesting server and parameters, UI/model pending state, handler response, and server continuation. Compare the returned outcome with the fetched contract rather than reconstructing it from memory.

If the server tool is configured but absent, inspect required capabilities with [MCP integration](mcp.md). If a dialog appears but the request hangs, trace closure/cancellation and whether a valid response reached the correct server. If it breaks after reconnect, compare the new initialization configuration. If only a custom UI fails, compare its handler ownership and lifecycle with [frontend guidance](frontends.md).

Validate the interaction relevant to the change, including rejection or cancellation when affected. Report the first observed failed boundary and distinguish an untested handler from a completed end-to-end capability flow.
