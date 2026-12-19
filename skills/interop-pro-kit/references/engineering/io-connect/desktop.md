# io.Connect Desktop documentation

Read when answering, building, configuring, or diagnosing io.Connect Desktop. Use this orientation with Engineering's documentation workflow to choose the next information request. Official documentation supplies product behavior; these concepts prepare you to find it.

## Understand the responsibility

Distinguish the installed **Desktop platform**, its **Gateway**, **app definitions and stores**, **running app instances**, and **client libraries**. Application integration differs from constructing and distributing a customized platform through a **seed project**.

System settings, app definitions, client initialization, customized system apps, and seed-project modifications are different change surfaces. Establish which owns the requested behavior. Identify the actual language/framework, operating system, and deployed platform/library versions when they affect the operation; shared API names alone do not establish compatibility.

For app definition JSON, deployment to the user's Desktop, or a missing launcher entry, **follow [local registration](registration.md) before touching files**. Distinguish this from packaging the Desktop platform or registering a running window.

## Choose the index

| Entry point | Information available and when to use it |
| --- | --- |
| [Product documentation index](https://docs.interop.io/desktop/llms.txt) | Product orientation and guide entries with titles, descriptions, and Markdown destinations. Start here for architecture, language-specific app integration/capabilities, configuration, UI customization, seed-project tooling, delivery, diagnostics, testing, tutorials, and release/support information. |
| [JavaScript API reference index](https://docs.interop.io/desktop/reference/javascript/llms.txt) | Generated JavaScript/TypeScript reference organized by namespace and API/type entries, including separately named API generations where documented. Start here for exact JavaScript members, signatures, parameters, return types, and related definitions. It is not a native-SDK reference. |

Choose according to the next question; do not automatically fetch both. A conceptual question starts with the product index. A precise JavaScript type question can start with the reference index and add a guide when setup or lifecycle remains unclear. Compare namespace, library, description, and API generation before choosing among similarly named entries.

## Turn the task into a lookup

These are search clues, not fixed headings or a capability inventory. Adapt to the current index's descriptions and grouping.

| Task | Questions and concepts to look for |
| --- | --- |
| Integrate an app | Actual language/framework, initialization, app definition, process/window registration, instances, preferences. Is the app web, native, or headless? |
| Exchange data/actions | Shared Contexts, Channels, Interop methods/streams, Intents, FDC3, Pub/Sub where relevant. Find both the mechanism and its language-specific implementation. |
| Manage windows/state | Window management, groups, Workspaces, window/Workspace context, Layouts. Which object, visual integration, or persistence scope is involved? |
| Configure/customize | Gateway, system configuration, app stores, Launcher/Launchpad, services, interception, notifications, search, modals, themes, system apps. Which setting or extension owns the behavior? |
| Build, deploy, test, or diagnose | Seed project, components, modifications, CLI, packaging, signing, updates, OS support, testing, logging, developer tools, release notes. Distinguish build-tool requirements from runtime requirements. |

For .NET, Java, VBA, Delphi, Dash, Blazor, C Exports, and other client technologies, locate the documented initialization and capability guides through the product index. Detailed references may be embedded in a language guide. An absent dedicated page is a documentation gap, not proof of unsupported functionality. Do not infer JavaScript parity or manufacture native-reference paths.

For app lifecycle or Layout work, inspect the documented API generation and current/legacy or experimental status against the deployed versions and existing code. Do not silently migrate an app. Follow related types and nested objects when operations belong to a registry, instance, Workspace, or other subordinate API.

For FDC3, OS support, or older deployments, retrieve the applicable compliance, requirements, and release evidence rather than treating the latest index as a compatibility guarantee. When a task extends to another product's responsibilities, read [Manager](../manager.md), [Insights](../insights.md), [Bridge](../bridge.md), or [Application Adapters](../adapters.md) as needed.
