# io.Connect Browser documentation

Read when answering, building, configuring, or diagnosing io.Connect Browser. Use this orientation with Engineering's documentation workflow to choose the next information request. Official documentation supplies product behavior; these concepts prepare you to find it.

## Understand the responsibility

The **Main app / Browser Platform** owns platform setup and coordination. **Browser Client apps** participate through client libraries. The **Home App** is a platform/UI starting-point concept; **Workspaces** introduce setup, UI composition, and runtime API concerns. Identify which responsibility the task changes before searching for configuration or code.

A type named `Config` can describe a client factory rather than platform setup. Confirm its owning library and scope. Similarly, connecting a Browser environment to Desktop and running an app inside Desktop are distinct situations; consult the applicable documentation before assuming the same behavior.

## Choose the index

| Entry point | Information available and when to use it |
| --- | --- |
| [Product documentation index](https://docs.interop.io/browser/llms.txt) | Product orientation and guide entries with titles, descriptions, and Markdown destinations. Start here for concepts, Main/client setup, framework integration, capabilities, UI customization, configuration, requirements, delivery, diagnostics, tutorials, and release information. |
| [JavaScript API reference index](https://docs.interop.io/browser/reference/javascript/llms.txt) | Generated JavaScript/TypeScript reference organized by namespace and API/type entries. Start here for an exact method, parameter, return type, or type definition in the indexed library. Check the owning namespace; this directory does not replace platform setup guidance. |

Select the index that answers the next question; do not automatically fetch both. A product explanation normally needs the product index and a selected overview. A narrow signature question can start directly in the API index, adding a guide only when prerequisites or semantics remain unresolved.

## Turn the task into a lookup

These are search clues, not fixed page titles or a capability inventory. Use the live index's descriptions and surrounding context when its terminology differs.

| Task | Questions and concepts to look for |
| --- | --- |
| Build/customize the platform | Main app, Browser Platform, Home App, initialization, platform configuration, UI components, plugins, interception. Is this startup logic, a platform setting, or a client change? |
| Integrate an app | Browser Client, the actual framework, initialization, app definitions, instances, preferences. How does the app join the environment and become launchable? |
| Exchange data/actions | Shared Contexts, Channels, Interop, streaming, Intents, FDC3. Which mechanism and setup implement the organization's intended workflow? |
| Compose/restore the environment | Windows, IFrames, Workspaces, Workspace context, Layouts, permissions. Is the task about enablement, visual composition, saved state, or an API operation? |
| Add platform interactions | Notifications, search providers/clients, modals, themes, channel selector, intent resolver. Does the task require platform configuration, UI integration, or client API use? |
| Deliver or investigate | Requirements, security, CLI/templates, deployment, upgrades, logging, developer tools, release notes. Which browser, platform, or library constraints affect the result? |

For Workspaces, distinguish enabling the capability, customizing its app/frame UI, and manipulating instances or context. For Layouts, look for browser compatibility, permissions, and persistence requirements as well as operations. For FDC3, discover the product's current compliance and implementation guidance for the deployment; do not infer support from Desktop.

For implementation, combine setup/behavior guidance with reference details as needed. Follow relevant types and nested objects rather than assuming every operation lives on the top-level API. Keep versions, defaults, commands, and exact section names in the fetched documentation. When a task extends to another product's responsibilities, read [Manager](../manager.md), [Insights](../insights.md), [Bridge](../bridge.md), or [Application Adapters](../adapters.md) as needed.
