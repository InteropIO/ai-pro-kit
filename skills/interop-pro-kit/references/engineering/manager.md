# io.Manager documentation

Read for io.Manager questions, deployment, administration, platform provisioning, or application integration. Use Engineering's fresh-documentation workflow; this orientation prepares the lookup, while retrieved documentation establishes behavior.

## Identify the responsibility

Distinguish the **Manager Server**, **Admin UI**, **database**, and **connected io.Connect platform or client app**. Central stores concern app definitions, Layouts, preferences, and platform configurations. A stored definition is different from a running app; changing server data is different from configuring how a platform retrieves it.

Authentication establishes identity; authorization concerns permitted operations and resources. Layout ownership and sharing introduce another access question. Determine which boundary the task concerns before looking for a login setting, permission group, or sharing rule. Organization policy supplies the intended access, not the documentation's example identities or groups.

## Use the index

Start with the [io.Manager documentation index](https://docs.interop.io/manager/llms.txt). It leads to architecture, requirements, deployment, upgrades, authentication, authorization, databases, server/UI/platform configuration, Layout management, client interactions, OpenTelemetry, OpenAPI support, and package changelogs. Titles and descriptions locate the current Markdown sources; they are not sufficient evidence for an implementation.

Configuration and API details can be embedded in guide pages. Search the relevant document's headings and types before looking for a separate reference catalog. Client-library APIs, server REST endpoints, and Admin UI configuration are different interfaces; an entry named “API” or “Config” does not establish which one it describes.

## Turn the task into a lookup

These are vocabulary clues, not fixed titles or a frozen feature inventory.

| Task | Questions and concepts to look for |
| --- | --- |
| Explain or provision | Architecture, app/Layout/preferences/configuration stores, platform connection. What is centrally managed, and which platform consumes it? |
| Deploy or extend | Requirements, license, template deployment, server and UI packages, database, health checks, extension points. Which component and deployment approach owns the setting? |
| Configure access | Authentication provider, server/UI/platform login, authorization, permission groups, Layout access. Is the problem identity, operation permission, or resource visibility? |
| Manage Layouts | Layout models, ownership, sharing, conflicts, migration, preview/status, Admin UI versus REST. Which server and client models must agree? |
| Integrate an app | Manager client library, connection state, capability checks, data refresh, user/group queries, configuration changes. Locate initialization and the embedded method/type reference for the actual client role. |
| Operate or upgrade | Database maintenance, schemas, audit, diagnostics, OpenTelemetry, OpenAPI configuration, upgrade notes and component changelogs. Which versions and data changes are involved? |

Resolve configuration-object versus environment-variable precedence from the selected reference. Check server, Admin UI, client-library, and platform versions separately; a current guide or client method does not prove deployment support. Treat migration guidance as a distinct operation, not an implied instruction to migrate.

For platform-owned initialization or behavior beyond Manager's connection guide, read [Browser](io-connect/browser.md) or [Desktop](io-connect/desktop.md) as applicable. Manager server telemetry starts in this index; use [Insights](insights.md) when the task concerns io.Connect platform/app telemetry. Discover exact endpoints and contracts from Markdown; an OpenAPI/Swagger mention does not authorize an HTML lookup or prove access to a running server.
