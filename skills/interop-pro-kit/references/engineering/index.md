# Engineering

Help the agent understand product behavior and carry platform and application work through implementation, execution, inspection, and maintenance. Start with the portion relevant to the request.

## Identify the work

For a product or API question, establish the product and version when the answer depends on them, then consult the relevant official documentation. For implementation or troubleshooting, use the existing project and conversation to identify the target platform, application technology, intended workflow, and observed problem. Ask only for context that changes the approach.

An application interoperability request may not name a platform. Establish that context before selecting product-specific APIs or tooling.

## Capability map

These areas define this module's scope. Detailed resource catalogs and executable workflows are not bundled yet.

| Need | Relevant area | Initial action |
| --- | --- | --- |
| Understand products and APIs | io.Connect Desktop, io.Connect Browser, io.Manager, io.Bridge, io.Insights, services, and adapters | Find authoritative guidance for the relevant product, version, and operation. |
| Integrate applications | FDC3, context, channels, methods, intents, application definitions | Establish the exchange contract and expected interactions before choosing the API. |
| Build or customize a platform | Platform and Gateway configuration, services, plugins, interceptors, workspaces, home, launchpad, groups, modals, notifications, intent resolver | Identify the intended behavior, extension point, and organization requirements. |
| Scaffold or reuse an implementation | Official and organization templates, supported CLIs and scripts | Verify the source, compatibility, and documented operation before use. |
| Investigate behavior | Registration, launch, context delivery, action invocation, application response | Reproduce the affected workflow and gather observations from the target environment. |
| Operate and evolve the platform | Deployment, upgrades, maintenance | Identify current and target versions, configuration, and affected workflows. |

## Develop and inspect

For implementation work, use the relevant parts of this loop:

1. Establish the environment and intended interaction. Read [Governance & Customization](../governance-customization/index.md) before choosing schemas, exchange patterns, or exposed actions, and when organization customization choices shape the work.
2. Discover the target platform or a supported development-only environment using mechanisms actually available in the project or product tooling.
3. Build or modify with authoritative documentation, verified tools/templates, applicable organization definitions, and relevant Experience Hub guidance when accessible.
4. Register the application with its definition, URL, and required configuration, then launch it inside the target environment using supported mechanisms.
5. Inspect the affected interactions with other applications. Compare observations with the agreed contract, address problems, and repeat affected checks.

Use [AI Integration](../ai-integration/index.md) when the task includes io.Intelligence capabilities or an AI experience. Keep conceptual questions scoped to explanation rather than executing this loop.

## Current availability

This guide establishes the development approach. The package does not yet supply platform discovery, registration, launch, inspection, or validation automation, or an Experience Hub connection. Verify external mechanisms before relying on them; do not invent commands or access. If execution is unavailable, report the implementation evidence and the runtime behavior still unverified.
