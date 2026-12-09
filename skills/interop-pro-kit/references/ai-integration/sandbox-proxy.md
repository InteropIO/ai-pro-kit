# MCP Apps sandbox proxy

Use when serving, configuring, or diagnosing the isolation page used by an MCP App host. Read [MCP Apps](mcp-apps.md) if the overall flow is unresolved.

## Retrieve the isolation and transport contract

Search the current AI index for sandbox proxy module guidance, the proxy package reference/examples, and AI Web's proxy protocol examples and configuration. Use the ready-made package or official infrastructure template where appropriate; custom implementations need the full current handshake and messaging contract.

Distinguish the trusted host, proxy page, and untrusted guest HTML. Verify which frame carries the sandbox and how messages cross it. Do not remove isolation or inject the guest into the host to make rendering work. The product's runtime HTML is separate from the prohibition on fetching HTML documentation.

## Establish deployment and mode

Inspect the host's configured proxy location and actual served page. Use an existing verified deployment or [materialize the proxy infrastructure template](scaffolding.md) alongside the application when needed. A proxy template is not an assistant frontend; inspect its own manifest and instructions instead of imposing an assistant backend requirement on it.

Read how the current host selects inline versus workspace mode, how that choice reaches the proxy, and which transport each mode uses. For workspace hosting, verify platform initialization and the package's instance-discovery behavior from the current reference. Avoid adding a competing io.Connect instance merely because the proxy element does not take one as an explicit input.

Retrieve the documented custom-element/import or custom-proxy requirements before writing the page. Confirm assets and exports in the installed package, deployment base paths, framing/security headers, and network reachability. Keep real deployment locations in project configuration; never invent an endpoint or weaken policy to bypass a missing prerequisite.

## Trace a rendering failure

Follow the host request, proxy load, component registration, mode selection, platform readiness where needed, guest-frame creation, ready handshake, and message relay. Inspect the proxy's own console/network errors, frame sandbox attributes, and traffic correlated to the correct app instance.

For a page that works inline but fails in a workspace, compare documented transports and platform discovery before changing the guest. For a page that loads but stays blank, confirm that it serves the intended component rather than stale output and that the inner frame and handshake exist. Check UI capability and resource evidence in the owning [MCP App workflow](mcp-apps.md) when the failure precedes proxy creation.

Report which boundary was observed and which remains unverified. A reachable proxy URL alone proves neither isolation correctness nor a working interactive tool result.
