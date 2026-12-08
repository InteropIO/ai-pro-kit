# Interop AI Pro Kit

The Interop AI Pro Kit equips agents working on application interoperability and the interop.io ecosystem. Its public skill, **`interop-pro-kit`**, brings together Engineering, Governance & Customization, and AI Integration.

## Skill package

Start at [skills/interop-pro-kit/SKILL.md](skills/interop-pro-kit/SKILL.md). The entry point routes agents to the relevant module and further resources as needed.

| Module | Responsibility |
| --- | --- |
| [Engineering](skills/interop-pro-kit/references/engineering/index.md) | Product/API guidance and the application/platform development, inspection, and maintenance loop. |
| [Governance & Customization](skills/interop-pro-kit/references/governance-customization/index.md) | Organization definitions, interoperability rules, customization choices, repository administration, and conformance. |
| [AI Integration](skills/interop-pro-kit/references/ai-integration/index.md) | io.Intelligence capabilities and reuse of the existing AI Dev Kit. |

The package provides activation metadata, module guidance, and documentation discovery for [io.Connect Browser](skills/interop-pro-kit/references/engineering/io-connect/browser.md) and [io.Connect Desktop](skills/interop-pro-kit/references/engineering/io-connect/desktop.md). Engineering prepares agents to choose a current product or JavaScript API index, then retrieve task-relevant Markdown. Only the four stable index URLs are maintained in the skill; page destinations and product details stay in the official documentation.

Every product answer, decision, and action requires freshly retrieved official documentation. Training data, stale conversation, and local copies cannot substitute for it; missing evidence must be reported without inventing the dependent answer or change.

Guidance for io.Manager, io.Insights, io.Bridge, and application adapters remains subsequent work, along with tool integrations, connection mechanisms, and runtime automation. Installation and distribution across agent hosts have not yet been established.

## Repository guidance

- [Kit information](kit-info.md): definitive product direction and planned capabilities.
- [Step 1 proposal](temps/step-1-proposal.md): approved foundation and implementation scope.
- [Step 2 proposal](temps/step-2-proposal.md): approved io.Connect documentation-discovery approach.
- [Authoring guidance](AGENTS.md): rules for maintaining progressive discovery.
- [Discovery cases](evals/discovery-cases.md): activation and navigation expectations, with verification status.
