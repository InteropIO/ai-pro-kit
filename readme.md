# Interop AI Pro Kit

The Interop AI Pro Kit equips agents working on application interoperability and the interop.io ecosystem. Its public skill, **`interop-pro-kit`**, brings together Engineering, Governance & Customization, and AI Integration.

## Skill package

Start at [skills/interop-pro-kit/SKILL.md](skills/interop-pro-kit/SKILL.md). The entry point routes agents to the relevant module and further resources as needed.

| Module | Responsibility |
| --- | --- |
| [Engineering](skills/interop-pro-kit/references/engineering/index.md) | Product/API guidance and the application/platform development, inspection, and maintenance loop. |
| [Governance & Customization](skills/interop-pro-kit/references/governance-customization/index.md) | Organization definitions, interoperability rules, customization choices, repository administration, and conformance. |
| [AI Integration](skills/interop-pro-kit/references/ai-integration/index.md) | io.Intelligence capabilities and reuse of the existing AI Dev Kit. |

The package provides activation metadata, module guidance, and documentation discovery for [io.Connect Browser](skills/interop-pro-kit/references/engineering/io-connect/browser.md), [io.Connect Desktop](skills/interop-pro-kit/references/engineering/io-connect/desktop.md), [io.Manager](skills/interop-pro-kit/references/engineering/manager.md), [io.Insights](skills/interop-pro-kit/references/engineering/insights.md), [io.Bridge](skills/interop-pro-kit/references/engineering/bridge.md), and [Application Adapters](skills/interop-pro-kit/references/engineering/adapters.md). Engineering prepares agents to choose a current index, then retrieve task-relevant Markdown and any further reference index advertised there. Only eight stable entry-point URLs are maintained in the skill; page destinations and product details stay in the official documentation.

Every product answer, decision, and action requires freshly retrieved official documentation. Training data, stale conversation, and local copies cannot substitute for it; missing evidence must be reported without inventing the dependent answer or change.

Tool integrations, connection mechanisms, and runtime automation remain subsequent work. Installation and distribution across agent hosts have not yet been established.

## Repository guidance

- [Kit information](kit-info.md): definitive product direction and planned capabilities.
- [Step 1 proposal](temps/step-1-proposal.md): approved foundation and implementation scope.
- [Step 2 proposal](temps/step-2-proposal.md): approved io.Connect documentation-discovery approach.
- [Authoring guidance](AGENTS.md): rules for maintaining progressive discovery.
- [Discovery cases](evals/discovery-cases.md): activation and navigation expectations, with verification status.
