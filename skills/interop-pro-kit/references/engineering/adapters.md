# Application Adapters documentation

Read for integrating third-party applications through io.Connect Application Adapters. Use Engineering's fresh-documentation workflow. The adapter family, generation, host environment, and direction of interaction determine the next lookup; generic familiarity with a vendor API or Office library is insufficient.

## Identify the integration

Distinguish the **vendor application**, **installed adapter or service**, **io.Connect platform/Gateway connection**, and **client library or exposed Interop contract**. Identify the adapter and platform versions, deployment location, and vendor prerequisites when they affect the operation. An API example does not establish that the adapter is installed, connected, licensed, or available to the current user.

For existing projects, identify the installed generation before selecting current or legacy guidance. Adapter families can expose different libraries, service APIs, protocols, configuration surfaces, and deployment mechanisms. Do not infer uniform APIs or Browser/Desktop support across them.

## Use the index

Start with the [Application Adapters documentation index](https://docs.interop.io/adapters/llms.txt). Its descriptions organize vendor families and their overview, requirements, deployment, configuration, usage, API/protocol, migration, and release material. Locate the specific adapter's overview when prerequisites or generation are unclear; a precise question can select its applicable API guide directly.

If the current product index advertises a JavaScript reference index, discover its URL there at runtime. Inspect its owning library and namespaces before selecting a type. An Office-library reference is not automatically the reference for every adapter or Excel generation. Some guide pages contain their own complete API reference; inspect those sections instead of assuming all types live in the generated catalog.

## Turn the task into a lookup

These distinctions are search vocabulary, not a maintained adapter inventory or support matrix. Use the current index for additional families and changed terminology.

| Need | Distinctions and concepts to look for |
| --- | --- |
| Excel integration | Adapter generation, add-in, service API, workbooks/ranges/tables, subscriptions, UDFs, ribbon/task panes, legacy Office-library integration. Is code calling a service or a spreadsheet formula exchanging data? |
| Outlook or Word | Office client-library initialization, adapter status, document/item objects, attachments, lifecycle events, related reference types. Separate app-facing operations from adapter setup. |
| Teams integration | Service App, Web Service, Platform App, Graph access, event subscriptions, rules/actions, UI integration. Which components are needed for the requested event or action? |
| Bloomberg integration | MDF/market-data feed versus TAPI/Terminal groups, worksheets, and functions; prerequisites, protocol versus JavaScript wrapper. Instant Bloomberg messaging is a separate adapter and contract. |
| Fidessa synchronization | Tracking Groups, Channel mapping, entity identifiers, inbound/outbound fields, mapping services, connection/reconnection. Which organization's data shape and direction apply? |
| Salesforce integration | Installed generation, platform-hosted versus standalone-browser use, Lightning Web Security versus Lightning Locker, connection owner, Utility Bar, plugins, context synchronization, Lightning Message Service, optional modules, migration. |

Retrieve the chosen family's current status, prerequisites, and version notes before recommending it. Keep experimental/legacy labels and compatibility in fetched sources. A migration guide does not authorize changing an existing integration's generation. When introductory material and a family-specific guide differ in scope, inspect the more specific requirements and report unresolved conflicts.

Use [Bridge](bridge.md) when the selected deployment requires remote connectivity; do not assume every adapter needs the same topology. Use [Browser](io-connect/browser.md) or [Desktop](io-connect/desktop.md) for additional platform registration, initialization, or packaging guidance. Apply Engineering's governance dependency before selecting identifier mappings, schemas, or exposed actions. Documentation describes operations; it does not demonstrate a running vendor application or successful data exchange.
