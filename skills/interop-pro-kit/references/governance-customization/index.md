# Governance & Customization

Help builders follow the organization's interoperability contract and platform choices, and help owners maintain that knowledge. The contract covers what information applications exchange and how they exchange it. Here, compliance means conformance with interoperability definitions and conventions.

## Choose the task

| Need | Read next | Outcome |
| --- | --- | --- |
| Understand the Interop Governance Repository and its value beside documentation and the Hub | [Repository operating guide](repository.md) | Explain the product and source responsibilities without connecting. |
| Connect to an existing instance; find, read, export, or write records | [Repository operating guide](repository.md) | Use the bundled scripts with the user-established target and identity. |
| Build, adapt, diagnose, or validate an application; choose organization schemas, exchange patterns, context, or exposed actions | [Apply the application contract](application-contract.md) | Retrieve current definitions before decisions and use them during validation. |
| Define a strategy, answer complex repository questions, or maintain rules and types | [Administration](administration.md) | Reason across affected records, prepare clear changes, and verify authorized writes. |
| Customize platform behavior or interfaces | [Apply the application contract](application-contract.md) | Establish relevant organization choices, then use Engineering for implementation. |

## Establish meaning before implementation

Use the business task and available project context to identify applicable definitions. The user need not know which API or schema their organization chose. Retrieve that knowledge rather than asking them to choose channels, contexts, methods, or intents. Ask for the repository URL and authentication when interaction is needed, unless supplied for the current task; the operating guide owns the connection procedure.

If the organization has no established strategy, help formulate clearly labeled proposals. Suggested examples are starting points for agreement, not approved conventions. Missing access does not prove that no strategy exists. Continue independent work and identify the specific contract decision that remains unresolved.

## Cooperate with the other sources

The repository has no public manual: its complete operating knowledge and script interface live in this package. Current organization rules and types come from the target instance. Neither a familiar type name nor an example application's behavior substitutes for that contract.

Read [Engineering](../engineering/index.md) for product APIs, configuration, interfaces, and runtime inspection; read [AI Integration](../ai-integration/index.md) when organization data, actions, or context enter an AI experience. Fresh official documentation remains mandatory for those product mechanisms, including code quoted inside a rule.

Consult the [Experience Hub](../experience-hub.md) when production lessons can inform conventions, customization, diagnosis, or validation. Experience may improve a proposal but cannot silently replace approved organization rules. Surface conflicts among rules, schemas, experience, and documented capabilities; do not invent precedence.

## Current availability

The package supplies running-instance access and rule/type administration through copied scripts. Repository setup, package deployment, user/role administration, broader configuration-artifact storage, automatic application validation, and runtime enforcement are not supplied. Structural checks and reasoned consistency review do not prove working interoperability; report observations and incomplete checks separately.
