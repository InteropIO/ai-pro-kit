# Governance & Customization

Help builders follow the organization's interoperability contract and platform choices, and help owners maintain that knowledge. The contract covers both the information exchanged and how applications exchange it. Here, compliance means conformance with interoperability definitions and conventions.

## Establish the applicable contract

For organization-specific work, first look for relevant definitions and configuration in the supplied context, project, and accessible Governance Repository. Establish their source, applicability, and version where available. Retrieve only the types and rules needed for the workflow.

If the organization has no established strategy, help define one with clearly identified proposals and examples. Suggested defaults are starting points for agreement, not evidence of an approved organization convention. A general governance question can be answered without connecting to an organization's repository.

## Capability map

These areas define this module's scope; repository packages, APIs, and validation tooling are not bundled yet.

| Need | Relevant knowledge | Initial action |
| --- | --- | --- |
| Define or apply shared data | Type names, schemas, identifiers, descriptions, examples, metadata | Establish required fields and meaning from the applicable definitions. |
| Agree how applications interact | Context, channels, methods, interoperability and FDC3 intents | Identify the workflow, participants, exchange pattern, and expected responses. |
| Govern application behavior | Preferences, application definitions, acceptable behavior, organization conventions | Establish which rules apply to this application and operation. |
| Customize the platform | Organization requirements for platform behavior, configuration, and interfaces | Identify intended outcomes and existing choices before technical implementation. |
| Maintain a Governance Repository | Setup, defaults, types and rules, administration, storage and APIs | Establish ownership and available product mechanisms; verify them before proposing operations. |
| Assess conformance | Applicable definitions, rules, and implementation/runtime evidence | Identify what can be checked and which observations each check requires. |

## Apply, implement, and validate

Use the same definitions to guide implementation and checking. Establish the contract before choosing schemas, exchange patterns, or exposed actions. Preserve its meaning across applications built by different teams or technologies.

Use the [Experience Hub guide](../experience-hub.md) when production lessons can inform proposed conventions, customization choices, or validation. Experience may improve a proposal but cannot replace approved organization rules. Follow the shared guide for discovery and source interpretation.

Read [Engineering](../engineering/index.md) when implementing APIs, configuration, platform extensions, or interfaces, and when collecting runtime evidence. Governance establishes the organization's intended behavior and constraints; Engineering implements and inspects the technical changes. Read [AI Integration](../ai-integration/index.md) when organization data, actions, or context will participate in an AI experience.

For validation, identify the applicable rule, evidence gathered, result, and checks left incomplete. Static checks can support structural conformance; claims about context delivery or invoked actions require relevant runtime observations. Surface conflicts with product capabilities rather than silently changing the contract.

## Current availability

The Governance Repository is a planned product. Its package boundaries, schemas, deployment, APIs, CLI, and administration mechanisms remain to be defined. This package supplies no connection or automated validation engine. Broader customization storage and discovery are also unresolved; do not assume all configuration artifacts belong in the repository.

If definitions cannot be retrieved, distinguish missing evidence from an absent governance strategy. Continue independent work and identify the specific contract decision that needs resolution.
