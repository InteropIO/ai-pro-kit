# Interop AI Pro Kit

The Interop AI Pro Kit equips the AI agents used by professionals who build, configure, govern, and maintain interop.io environments. It connects authoritative product documentation, supported tools and templates, interop.io's production experience, and an organization's own interoperability definitions so that an agent can use that knowledge while doing practical work.

The public skill developed in this repository is the agent-facing entry point into that kit. It guides the agent through the relevant resources and workflows, bringing together three cooperating modules: **Engineering**, **Governance & Customization**, and **AI Integration**.

The intended outcome is an agent that can help produce an application or platform that fits its organization's environment, then run, inspect, debug, and validate the result using the same definitions that informed implementation.

## Purpose and status of this document

This document is the definitive explanation of the Interop AI Pro Kit and the public skill developed in this repository. It defines the kit's purpose, the skill's responsibilities, its supporting resources, and the intended workflows that guide implementation.

It describes the product direction and planned capabilities. Implementation decisions that remain open are identified throughout and collected at the end of the document.

## The problem the kit addresses

The intended user already has a capable AI agent and model. General capability alone leaves two gaps:

1. **Relevant knowledge.** The agent needs to understand interop.io products, practical implementation experience, and the conventions and customization choices of the particular organization it is helping.
2. **Practical capability.** The agent needs supported ways to create an application or platform, connect it to the target environment, launch it, inspect its behavior, and debug problems.

An agent can understand an API without knowing which instrument schema an organization uses or whether a selection should be shared through workspace context, a channel, a method, or an intent. It can also generate plausible application code without establishing that the application participates correctly in a real io.Connect environment.

The kit brings knowledge and execution together. Organization-specific rules inform the work from the beginning and provide a reference for checking its result.

## The environment the kit serves

A coherent interoperability environment has three foundations:

| Foundation | What it includes | Why it matters |
| --- | --- | --- |
| Platform | io.Connect Desktop or io.Connect Browser, with the services the organization needs, such as io.Manager, io.Bridge, io.Insights, and adapters. | Hosts and coordinates the environment and its applications. |
| Applications | Business applications built by different teams, potentially using different technologies. | Deliver the capabilities users need and participate in shared workflows. |
| Governance & customization | Shared data definitions, interoperability rules, and the choices that shape platform behavior and experience. | Lets independently developed applications work together consistently in an environment tailored to the organization. |

The third foundation establishes a shared contract covering both **what information is exchanged** and **how it is exchanged**.

For example, a research application and a trade application need to agree on the instrument type, its required identifiers, and the context structure. They also need to agree on the exchange pattern for the workflow. When both follow the same contract, selecting an instrument in one application can produce the expected response in the other.

As the application estate grows, this shared contract prevents fragmented data and inconsistent behavior. Connectivity becomes useful interoperability when applications understand the information and actions they exchange.

## Who the kit supports

The kit supports three responsibilities. These can belong to separate teams or overlap within one person or team.

### Platform team

The platform team builds and owns the environment throughout its lifecycle. Its work includes:

- Bootstrapping io.Connect Desktop or io.Connect Browser and establishing the required environments.
- Building and maintaining services, plugins, interceptors, and other platform extensions.
- Customizing platform interfaces such as workspaces, home, launchpad, groups, modals, notifications, and the intent resolver.
- Owning platform and Gateway configuration in line with business requirements.
- Configuring integrations with io.Manager, io.Bridge, io.Insights, and adapters as needed.
- Managing deployment, upgrades, maintenance, and the evolution of the platform.

The agent needs product knowledge, practical lifecycle guidance, and the organization's requirements and design choices to support this work.

### Application builders

Application builders deliver business capabilities that participate correctly in the organization's platform. Their work includes:

- Choosing suitable application technology and using the relevant io.Connect APIs.
- Reading and sharing approved data types through agreed exchange patterns.
- Maintaining application definitions and configuration, including launch behavior, sizing, custom properties, and exposed interoperability capabilities where applicable.
- Demonstrating the application alongside existing applications, including a demonstration layout where useful.
- Exposing useful actions through methods or intents that can become tools for AI experiences through the platform's MCP integration.
- Adding AI capabilities when the application's purpose calls for them.

The expected result is a working business application whose behavior fits the environment around it.

### Interop governance

The governance responsibility maintains the shared contract. Its work includes:

- Defining and updating data types, structures, identifiers, descriptions, and examples.
- Defining and updating interoperability rules and the contexts in which they apply.
- Validating applications against those definitions and rules.
- Maintaining the shared repository as the organization's environment evolves.

**Interop governance** describes a responsibility without requiring a particular job title. In this context, compliance means conformance with interoperability definitions and conventions.

## What the kit and the public skill are

The **kit** is the overall combination of agent guidance, cooperating modules, tools, templates, and connections to supporting knowledge sources and products.

The **public skill** is the guidance an end user's AI agent loads to work with that kit. It tells the agent how to understand the task, discover the relevant environment and rules, consult the right sources, use supported tools, and verify what it builds. It can include supporting scripts for repeatable operations.

### First use and session context

Organizations prepare an **Interop Kit Config** Markdown file and distribute it privately to authorized users. The [example](example-config.md) illustrates optional project context and a section per service. Pilot users can supply a Basic username and password directly in the file. Browser sign-in stays with the provider.

The [session guide](skills/interop-pro-kit/references/session.md) directs agents to save the confirmed file privately inside the project for a project installation or in the agent's persistent global configuration directory for a global installation. Persistence depends on host capabilities. Agents check for a saved file before requesting one and ask for an update if it goes missing or becomes outdated.

On first use each session, the agent asks the user to confirm the config details and every service destination, even for a newly supplied file. It can answer independent questions while waiting. Confirmation applies across modules for that session only. A change of project or target requires fresh confirmation before access.

### Platform definitions

The organization can describe its platforms in free text in the Interop Kit Config (Pro Config), in the Governance Repository, or in both. The [repository convention](skills/interop-pro-kit/references/governance-customization/repository.md#identify-platform-definitions) identifies a Mandatory rule whose only tag is `Platform Definition`. Its body describes the environments and their configurations. This convention requires no special rule title or structured configuration format.

The agent reads platform details at startup and checks a connected repository before environment-dependent decisions. It [matches definitions to the target](skills/interop-pro-kit/references/session.md#establish-the-platform), communicates relevant products, versions, services and constraints, and uses them throughout development, deployment planning and validation. A Mandatory rule establishes the organization's requirements. Disagreement about what is installed needs clarification. Actual availability requires runtime evidence.

### Sources and access

The skill connects resources that have their own ownership and lifecycle. Official documentation remains maintained as documentation. The Experience Hub maintains interop.io's distilled production knowledge. Each organization maintains its Governance Repository. Tools, packages, and templates provide the supported execution mechanisms.

Publishing the skill does not make the Hub's restricted content or an organization's repository public. Access to those resources remains separate from access to the skill. Hub discovery uses Markdown fetches through an index. Production authentication and deployment remain to be specified. Agents use the user-established Governance Repository server's Swagger documentation and call its HTTP endpoints directly with authorized access.

### Three cooperating modules

| Module | Main responsibility | Contribution during a task |
| --- | --- | --- |
| Engineering | Help the agent find authoritative information, use supported tools, and run and inspect what it builds. | Product and API guidance, scaffolding, platform discovery, application registration, launch, inspection, and debugging. |
| Governance & Customization | Connect development to the organization's definitions and choices, and help maintain their source. | Retrieve and apply types and rules, support customization decisions, validate applications, and help build and administer the Governance Repository. |
| AI Integration | Help add AI capabilities to platforms and applications using io.Intelligence and the existing AI Dev Kit. | Guidance for io.Assist, AI Web, MCP Web, MCP HTTP, Working Context, Code Mode, and relevant templates. |

These modules cooperate within a task. Governance informs engineering from the beginning. AI Integration contributes when AI functionality is part of the requested outcome. An application-building task can therefore use all three without requiring the user to treat them as unrelated activities.

This repository provides the public skill for one kit with three cooperating modules. The internal file layout, supporting skills if any, and the mechanics of reusing the existing AI Dev Kit remain implementation decisions, informed by evaluation of agent performance.

## The resources the skill connects

Engineering draws on four complementary resources:

| Resource | Question it helps answer | Role |
| --- | --- | --- |
| Official documentation | What does the product support, and how do its APIs behave? | Authoritative reference for product behavior and APIs. |
| Official tools and templates | How can the agent perform this operation or get started consistently? | Supported starting points and repeatable execution mechanisms, extendable with organization-specific templates. |
| Interop Experience Hub | What practical lessons from production can inform the approach? | Distilled implementation, operation, and support experience from interop.io. |
| Interop Governance Repository | Which definitions and rules apply in this organization? | Maintained organization-specific types and interoperability rules. |

The skill's instructions help the agent find and apply the relevant material without embedding duplicate copies of the official documentation. The Hub complements the documentation with experience; the organization's repository supplies the shared contract for its own environment.

### Official documentation, tools, and templates

The skill should teach efficient documentation discovery and use, including how to find the product and API guidance needed for the current task.

Supported CLI tools, scripts, and templates provide consistent ways to perform the operations they support. Planned starting points span offerings such as io.Connect Desktop, io.Connect Browser, io.Manager, and io.Bridge. Teams can extend the official starting points with their own templates.

The complete tool inventory and the commands and templates available for each product must be established when implementing the skill.

### Interop Experience Hub

The Interop Experience Hub is an interop.io product in development that brings together lessons from more than fifteen years of interoperability in production at major financial enterprises. The local pilot supports user-delegated Auth0 sign-in through the kit's read-only Markdown helper. The Hub owner manages account permissions separately.

Its knowledge is distilled from Jira issue histories, implementation methodologies, internal documentation and guides, maturity models, and support discussions, including Microsoft Teams support channels. A lesson synthesizes learning from these sources and can be created or updated by multiple sources over time; it is not simply a summary of one ticket or discussion.

Official documentation teaches product capabilities and contracts. The Hub adds experience about using those capabilities effectively: approaches that work, pitfalls to avoid, diagnostic clues, and validation needs. Agents should consult it proactively when practical choices can benefit from that experience, as well as when troubleshooting.

The Hub is an online, wiki-style knowledge base of Markdown pages. Its index lists topics and their URLs; each topic lists all assigned knowledge pages with titles, URLs, and descriptions. Lessons include metadata, related-page links, and official documentation links. There is no search/query HTTP API. Agents reason from the fetched index and descriptions to select topics, lessons, and relevant neighbors progressively.

There is no public documentation for operating the Hub. The installable kit therefore carries complete guidance for understanding, accessing, navigating, interpreting, and applying it in the [Hub guide](skills/interop-pro-kit/references/experience-hub.md). Evolving lessons remain external and are fetched for the current task; the public skill does not contain a copy of the knowledge base.

The Hub follows these principles:

- The guidance is available to authorized people and their AI agents.
- Material is anonymized, with proprietary customer information excluded.
- The Hub adds practical implementation and troubleshooting experience alongside authoritative product documentation.
- The Pro Kit makes relevant experience available in the context of the task.
- Draft and stable lessons currently receive equal treatment. Status does not affect selection, priority, trust, or caveats; evidence and applicability in the lesson itself govern its use. A future status preference would require an explicit policy change.

The knowledge base is privately managed. Markdown discovery is established; production authentication, authorization, deployment, and commercial arrangements remain to be defined. Local reachability is specific to the fetching environment and does not establish access for every agent host.

### Interop Governance Repository

The Interop Governance Repository is an interop.io product in development that gives each organization a centralized, maintained home for its interoperability knowledge. It defines what applications exchange and how they exchange it, so applications built by different teams and at different times can participate in the same workflows.

Official documentation establishes supported product mechanisms and the Experience Hub adds production lessons. Neither establishes the particular organization's data meanings or exchange conventions. The repository supplies that local contract; the agent retrieves it before making interoperability decisions instead of asking application builders to choose conventions already established by their organization.

#### Repository contents and knowledge ownership

A running instance holds free-text rules and type definitions. Rules express behavior, scope, conditions, and constraints. Types express shared data meaning and structure, with descriptions, aliases, JSON Schema, and supported sharing metadata. Rules may address methods, contexts, channels, intents, application behavior, preferences, and customization; these are possible subjects, not a mandatory category taxonomy or a promise of structured fields for every mechanism.

Organizations can categorize rules with shared [tags](skills/interop-pro-kit/references/governance-customization/repository.md#navigate-by-tag). Agents use their names and descriptions to navigate by topic, combine filters and suggest useful labels. Rule scope determines applicability and the Mandatory designation governs departures. Contract decisions still account for relevant rules outside the selected tags. [Tag administration](skills/interop-pro-kit/references/governance-customization/administration.md#categorize-and-manage-rule-tags) distinguishes editing a rule's labels from changing the shared vocabulary.

The agent follows the [rule departure procedure](skills/interop-pro-kit/references/governance-customization/index.md#handle-departures-from-rules). A conflict with a Mandatory rule stops the affected work until the user chooses compliance or explains a specific bypass. Unmarked rules are guidelines. The agent recommends following them and warns about departures without requiring justification. Owners can ask for advice on which designation fits a rule. A bypass leaves the saved policy unchanged.

The [repository guide](skills/interop-pro-kit/references/governance-customization/repository.md) explains the kit's governance policy and how to discover the current interface. Each instance publishes Swagger documentation at `/docs`. The live definition owns its API contract, while current organization records supply the policies and definitions. Platform APIs quoted in rules still require fresh official product documentation.

#### Product deliverables and current access

Two JavaScript npm packages, one for the backend and one for the frontend, are used to create an instance. An administration UI supports managing its contents. Package names, installation/startup, deployment and storage contracts, suggested defaults, and setup CLI support remain future kit work.

Use the server URL and authentication established for the session. Before calling the server, read its live Swagger definition and derive authentication, identity verification, operations and record formats from it. Use direct HTTP for discovery, reads, exports and authorized changes. No repository client ships with the kit.

#### The kit's two roles

For application and platform builders, the [application-contract workflow](skills/interop-pro-kit/references/governance-customization/application-contract.md) retrieves global and applicable scoped rules, full types, and relevant dependencies before choosing schemas, exchange patterns, or exposed actions. It uses those same definitions to guide implementation and validation alongside fresh product documentation and relevant Hub experience.

For repository owners, the [administration workflow](skills/interop-pro-kit/references/governance-customization/administration.md) supports complex questions, clear drafting, cross-record consistency review, authorized mutations, and read-back verification. It identifies breaking consequences and incomplete evidence. User/role administration and creating a repository from packages remain outside this running-instance capability.

Check the documented effects of each operation, particularly whole-field replacement, immutable identities and dangling references after deletion. Verify results against current records. Server acceptance alone cannot establish semantic consistency or runtime conformance. The kit supplies no automatic rollback, migration or enforcement.

#### Governance and customization

The module also establishes organization choices that shape platform behavior and experience. Those choices can appear in rule text. Broader configuration artifacts and their storage/discovery remain unresolved; the repository is not established as a general configuration-artifact store.

## Engineering and the practical development loop

Engineering must carry knowledge through to observable behavior in the target environment. The intended workflow is:

1. **Understand the task and environment.** Identify the application or platform being worked on, its intended workflow, relevant organization definitions, and the information still needed from the user or available resources.
2. **Find the platform.** Discover the target io.Connect environment. For experimentation, the agent can also help start and use a simple, supported development-only environment.
3. **Build or modify the application.** Use appropriate documentation, tools, templates, Hub guidance, and repository definitions together.
4. **Install or register the application.** Supply its application definition, URL, and the configuration required for the platform to recognize and launch it.
5. **Launch it inside io.Connect.** Run it in the environment where it is intended to participate in the workflow.
6. **Inspect and debug.** Observe interactions with other applications: whether the expected context arrives, actions invoke the appropriate capabilities, and the application responds correctly.
7. **Validate and iterate.** Check the result against the relevant repository definitions and rules, address issues, and repeat the necessary parts of the loop.

The kit can identify declared environments and install local Desktop definitions. Live platform detection, io.Manager uploads and built-in launch, inspection and validation automation remain future work.

The skill must distinguish an observed result from an unverified expectation. Generated code alone does not demonstrate that the application launches in the platform or interoperates correctly. Validation needs both the relevant definitions and evidence appropriate to the behavior being checked.

### Deploy an app to io.Connect

For an io.Connect application, “deploy to my system” means making the app available in the user's io.Connect environment. Server hosting supplies the web app's address and is a separate task. An organization can specify the exact Desktop environment and region key and enabled app stores in either source of platform definitions.

[Local Desktop registration](skills/interop-pro-kit/references/engineering/io-connect/registration.md) is a direct file-editing task. The agent follows the guide without a deployment script. It checks the definition against fresh documentation, locates the user's Windows or macOS folder, then creates a new file or edits the existing definition in place. If permissions block the edit, it supplies the file or specific changes and walks the user through the steps. Verification ends at the saved file. Checking visibility and launch awaits a supported connection to io.Connect. A per-user registration does not publish to other users. Browser and managed-only deployments cannot use this local route.

## AI Integration

AI Integration builds on the existing **io.Intelligence AI Dev Kit**, reusing its documentation guidance, template materializer script, and official templates.

It covers the following areas:

| Capability | Intended use |
| --- | --- |
| io.Assist | Start with an assistant experience and customize its interface and functionality. |
| AI Web | Build custom chat or ambient AI experiences. |
| MCP Web and MCP HTTP | Make appropriate application capabilities available as tools to the AI experience. |
| Working Context | Provide awareness of the active workspace, application state, shared context, and other relevant signals when made available. |
| Code Mode | Let AI discover available functions and compose tool calls in code for workflows with multiple steps. |

For example, an assistant can use the context of the instrument the user is already working with when the platform makes that context available. The builder uses the kit to bring the relevant capabilities into the application or platform.

Two agent roles are involved: the development agent using the Pro Kit, and the AI experience being built into the resulting product. The skill needs to guide the former in implementing capabilities for the latter.

For the development agent's operations, the skill favors supported CLI tools and deterministic scripts. AI Integration covers MCP Web and MCP HTTP as capabilities for connecting application functionality to the AI experiences being built.

## Principles for the public skill

The public skill follows these design principles and expected behaviors:

1. **Keep official documentation authoritative.** Teach the agent how to locate and use it efficiently. Avoid duplicating detailed reference material inside the skill.
2. **Carry opinionated workflow guidance.** Help the agent identify missing context and gather the information needed to steer development and maintenance correctly.
3. **Apply the organization's conventions from the start.** Retrieve relevant definitions before making interoperability decisions, then use those definitions to check the result.
4. **Promote an explicit governance strategy.** Help users follow an existing strategy or establish one with suggested defaults and a maintained repository. Explain its practical value for coherent application behavior.
5. **Keep the modules composable.** Bring the relevant engineering, governance, and AI guidance into the same task as needed.
6. **Use deterministic mechanisms for repeatable operations.** Provide scripts and guidance for supported CLI tools where appropriate, rather than relying on model reasoning alone for critical operations.
7. **Carry the task through execution and inspection.** Help the agent run what it builds and investigate behavior in the intended environment.
8. **Reuse existing AI Integration foundations.** Build on the io.Intelligence AI Dev Kit's documentation guidance and templates.

These principles define the skill's responsibilities. They do not yet specify its instruction format, command syntax, connection configuration, or validation engine.

## Example: an instrument research application

Consider the request: “Build an instrument research app for our platform.” The modules and resources cooperate as follows:

1. The agent establishes the target environment and intended workflow. It retrieves the approved instrument type and context-exchange rules from the organization's Governance Repository, and consults relevant Experience Hub guidance.
2. Engineering uses a suitable template and the appropriate io.Connect APIs to build the application. The organization definitions and practical guidance inform implementation choices.
3. If the requested application includes AI functionality, AI Integration contributes the relevant io.Intelligence guidance and starting points.
4. The agent registers the application, launches it inside the platform, and inspects its behavior alongside an existing application.
5. It runs validation checks against the repository's rules, uses the results to address issues, and verifies the affected behavior again.

The same maintained knowledge guides implementation and checking throughout this workflow.

## Distribution and maintenance

The distribution plan is to make the skill available through major AI agent providers, including OpenAI, Anthropic, and Google, using their appropriate marketplaces or distribution channels, and through Vercel's `npx skills` tooling for AI coding agents. Publication and compatibility with each channel remain part of the release work.

The supporting resources have separate maintenance responsibilities:

- Official product documentation continues to be maintained through its normal process.
- Official tools, scripts, and templates need to remain compatible with the products and operations they support.
- interop.io distills and maintains the Experience Hub's knowledge privately, with the access and content boundaries described above.
- Repository packages are intended to be published and maintained as product resources; each organization maintains its own repository contents and adapts defaults to its needs.
- The public skill maintains the guidance that connects these resources into usable workflows.

The kit's usefulness depends on those connections staying aligned as products, tools, and organization definitions evolve.

## Decisions still needed before implementation

The following implementation decisions remain open:

- **Skill structure and initial scope:** module layout, reuse of the existing AI Dev Kit, initial supported tasks, platforms, product versions, and agent hosts.
- **Resource discovery and access:** production Hub authentication/deployment and environment discovery beyond declared platform definitions. Documentation entry points, Hub Markdown discovery, and user-established Governance Repository connections are supplied; instance access and production deployment remain the owner's responsibility.
- **Tool inventory:** available official CLI commands, scripts, templates, organization-template discovery, and the operations each supports.
- **Runtime workflow:** how the agent discovers or starts a platform, registers apps beyond local Desktop stores, launches applications, inspects behavior, and manages the development environment.
- **Governance implementation:** repository setup/deployment and package contracts, user/role administration, suggested defaults, and broader customization-artifact storage. Running-instance operations use the current server's Swagger definition.
- **Validation:** supported rule types, automated checks, behavior that requires runtime observation, and how results and incomplete checks are reported.
- **Unavailable resources:** how the agent proceeds when the Hub, a Governance Repository, or a runnable platform is unavailable, and which claims it can substantiate in that situation.
- **Distribution and evaluation:** installation and update paths, release channels, and representative tasks for assessing agent performance and module cooperation.

These decisions should be resolved against the product direction and intended outcomes defined in this document.
