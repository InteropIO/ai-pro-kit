# Interop AI Pro Kit

The Interop AI Pro Kit equips agents working on application interoperability and the interop.io ecosystem. Its public skill, **`interop-pro-kit`**, brings together Engineering, Governance & Customization, and AI Integration.

## Set up your Interop Kit Config

The first time the agent asks for your **Interop Kit Config**, attach your organization's Markdown file or tell it where to find it. If you don't have one, say so. You can still ask general questions.

On hosts that support private storage, the agent saves the confirmed file inside your project for a project installation or in the agent's private configuration directory for a global installation. The agent tells you where to update it.

Each new session, check the project, environment and service addresses before confirming them. You can reuse the saved file without attaching it again. If it goes missing or becomes outdated, the agent asks you to restore it, update it or point to a replacement.

Pilot administrators can adapt the [fictional example](example-config.md). Distribute individual files privately. They can contain a readable password, so keep real files outside source control and the skill package. The [session guide](skills/interop-pro-kit/references/session.md) explains how the agent handles them.

## Describe your environments

In the Interop Kit Config (Pro Config), describe each environment in your own words. Include the platform, versions, enabled services, relevant settings and how apps get deployed. No special heading is required. You can also publish the description in the Governance Repository as a **Mandatory** rule with exactly one tag, `Platform Definition`.

The agent [checks both sources when available](skills/interop-pro-kit/references/session.md#establish-the-platform) for work that depends on your environment. It explains which details affect its recommendations and flags conflicts or gaps. A definition alone cannot establish that a service is running.

## Deploy an app to io.Connect Desktop

Include the Desktop environment and region key if known, along with whether local app definitions are enabled. If the agent can't determine the key and you don't know it, it uses `DEMO-INTEROP.IO`.

For a hosted web app, give the agent the URL your Desktop can open. For example, “Deploy Pricing Board at `https://apps.example/pricing/` to my UAT io.Connect.”

The agent follows the [Desktop registration guide](skills/interop-pro-kit/references/engineering/io-connect/registration.md) to create the app's JSON file or edit it in place. You don't need to run a script. If the agent can't save the change, it gives you the file or exact edits and steps for Windows or macOS. You can also ask for just the definition to review first. Server hosting, io.Manager uploads and Browser registration are separate.

## Skill package

Start at [skills/interop-pro-kit/SKILL.md](skills/interop-pro-kit/SKILL.md). The entry point routes agents to the relevant module and further resources as needed.

| Module | Responsibility |
| --- | --- |
| [Engineering](skills/interop-pro-kit/references/engineering/index.md) | Product/API guidance and the application/platform development, inspection, and maintenance loop. |
| [Governance & Customization](skills/interop-pro-kit/references/governance-customization/index.md) | Organization definitions, interoperability rules, customization choices, repository administration, and conformance. |
| [AI Integration](skills/interop-pro-kit/references/ai-integration/index.md) | io.Intelligence documentation, integration/diagnostic workflows, guide assistance, and official template materialization. |

The package provides activation metadata, module guidance, and documentation discovery for [io.Connect Browser](skills/interop-pro-kit/references/engineering/io-connect/browser.md), [io.Connect Desktop](skills/interop-pro-kit/references/engineering/io-connect/desktop.md), [io.Manager](skills/interop-pro-kit/references/engineering/manager.md), [io.Insights](skills/interop-pro-kit/references/engineering/insights.md), [io.Bridge](skills/interop-pro-kit/references/engineering/bridge.md), [Application Adapters](skills/interop-pro-kit/references/engineering/adapters.md), and [io.Intelligence](skills/interop-pro-kit/references/ai-integration/index.md). Engineering and AI Integration prepare agents to choose a current index, then retrieve task-relevant Markdown and any further reference index advertised there. Only nine stable documentation entry-point URLs are maintained in the skill; page destinations and product details stay in the official documentation.

Product answers, decisions, and actions require freshly retrieved official documentation, with the explicit kit-owned template, Hub, and Governance Repository exceptions below. Training data, stale conversation, and local copies cannot substitute for required retrieval; missing evidence must be reported without inventing the dependent answer or change.

The [Experience Hub guide](skills/interop-pro-kit/references/experience-hub.md) supplies complete operating knowledge for the Hub, which has no public manual. It teaches proactive use of production lessons and progressive index → topic → lesson discovery. The local index URL is maintained once in that guide; lessons remain external. Draft and stable pages are treated equally, with applicability and content evidence determining their use. Hub operating facts need no external documentation; product contracts still do. The local pilot includes an Auth0 PKCE helper for read-only access. See the guide for sign-in, session reuse and logout. Local access depends on the agent's execution environment, and production authentication/deployment remain unspecified.

The kit owns its template offering: [scaffolding guidance](skills/interop-pro-kit/references/ai-integration/scaffolding.md), the catalog, and the materializer define available presets, recommendations, ownership, and delivery. These facts and unchanged-source materialization do not require documentation access. Product API, compatibility, configuration, and runtime claims still do.

AI Integration incorporates the capabilities of the deprecated `foundations/io-intelligence` skill. Its task guides preserve frontend/backend integration, MCP, Working Context, Code Mode, MCP Apps, sampling/elicitation, tutorial assistance, and diagnosis. The [bundled materializer](skills/interop-pro-kit/scripts/materialize-template.mjs) retains the official pinned template catalog and provenance format. The historical foundation is retained for migration review and is not part of the installable package; users need only `interop-pro-kit`.

The catalog pins all five application presets and the supporting sandbox-proxy template to the verified official `V1.1.0` release. The proxy is infrastructure, not an assistant application.

The [Governance Repository guide](skills/interop-pro-kit/references/governance-customization/repository.md) explains how to read the target server's `/docs` Swagger definition before communicating directly over HTTP. The agent uses the server and authentication details established during session onboarding. Only general purpose and kit rule policy are available offline. [Application-contract guidance](skills/interop-pro-kit/references/governance-customization/application-contract.md) retrieves global and relevant scoped rules before organization-dependent decisions. [Administration](skills/interop-pro-kit/references/governance-customization/administration.md) covers cross-record reasoning, scoped changes, and verification. Platform APIs quoted in rules still require fresh official product documentation.

Repository setup/deployment, broader tool integrations, platform connection mechanisms, and runtime automation remain subsequent work. The kit does not provide automatic conformance enforcement, transactions, or migrations. Installation and distribution across agent hosts have not yet been established.

## Repository guidance

- [Kit information](kit-info.md): definitive product direction and planned capabilities.
- [Step 1 proposal](temps/step-1-proposal.md): approved foundation and implementation scope.
- [Step 2 proposal](temps/step-2-proposal.md): completed product and AI knowledge foundation, including template delivery.
- [Step 3 proposal](temps/step-3-proposal.md): completed Experience Hub integration and equal treatment of draft/stable lessons.
- [Step 4 proposal](temps/step-4-proposal.md): approved running Governance Repository integration and implementation record.
- [Authoring guidance](AGENTS.md): rules for maintaining progressive discovery.
- [Discovery cases](evals/discovery-cases.md): activation and navigation expectations, with verification status.

See [AI Integration migration and evaluations](evals/ai-integration.md), [Experience Hub evaluations](evals/experience-hub.md), and [Governance Repository evaluations](evals/governance-repository.md) for capability coverage, source review, and verification limits.
