# Working Context

Use to choose, implement, or diagnose business-context collection. Start from the current AI index; retrieve Working Context integration, schema configuration, runtime API, and relevant host configuration. These notes identify questions to investigate, not maintained tracker semantics.

## Identify the source and consumer

Distinguish source data in io.Connect from the schema that selects it, the collected result, and the assistant/MCP consumer. Establish whether the application needs standalone context, AI Web/io.Assist integration, or an MCP-facing context tool. Read the corresponding integration and client-capability behavior; do not assume configuring a server guarantees that every client receives a context tool.

Before choosing shared properties or exposing business data to an assistant, apply [Governance & Customization](../governance-customization/index.md). Observe the real object, ownership, identifiers, path, value type, and availability time. Do not design from an assumed example payload or treat generated descriptions as approved organization definitions.

## Search by source and lifecycle

| Source or concern | Details to verify in current documentation and the project |
| --- | --- |
| Global context | Named-context selection, missing data, precedence when several sources match, updates and removal |
| Channel | Current versus named channel, actual membership, switching, update behavior |
| Workspace | Workspaces API/library availability, window membership, target modes, Browser/Desktop applicability |
| Application instance | Already-running versus newly started instances, selection, initial read versus subsequent updates |
| Schema | Allowed source combinations, nested paths, descriptions, value types, validation and warning behavior |
| Consumer | Factory/configuration owner, current-value/change APIs, run inclusion, MCP client capability negotiation |

Treat reactivity and environment restrictions as questions requiring fresh evidence. If documentation is silent or conflicts with observed tracking, state that limit; local code/logs may explain the installed behavior but cannot establish a supported cross-version contract.

## Implement or isolate missing data

Choose the narrowest source that represents actual ownership. Start with one needed property and the documented schema, then inspect the collected value before adding downstream prompts or tools. Change the real source and observe updates through the current runtime API. Capture initialization order, library registration, source selection, and warnings as well as output.

For absent workspace data, inspect API availability and actual hosted-window membership before changing paths. For channel data, inspect membership and selection. For instance data, compare initialization/start/update timing rather than assuming all source types track identically. When several candidates contain the same path, prove which one supplies the value.

Once collection is proven, trace its inclusion in the assistant run or MCP response. Missing source data, incorrect collection, and ignored context in an otherwise valid run are different failures. Read [Engineering](../engineering/index.md) for a platform API/setup dependency, and [frontend guidance](frontends.md) only when collected context fails at the assistant boundary. Validate against the same organization contract and report which changes were actually observed.
