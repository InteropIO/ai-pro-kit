# Interop AI Pro Kit

The Interop AI Pro Kit equips the AI agents used by professionals who build, configure, govern, and maintain interop.io environments. It connects authoritative product documentation, supported tools and templates, interop.io's production experience, and an organization's own interoperability definitions so that an agent can use that knowledge while doing practical work.

The public skill developed in this repository is the agent-facing entry point into that kit. It guides the agent through the relevant resources and workflows, bringing together three cooperating modules: **Engineering**, **Governance & Customization**, and **AI Integration**.

The intended outcome is an agent that can help produce an application or platform that fits its organization's environment, then run, inspect, debug, and validate the result using the same definitions that informed implementation.

## Purpose and status of this document

This document records the product understanding that will guide the development of the public skill. It describes the intended kit, the skill's responsibilities, its supporting resources, and the decisions that remain open. It does not claim that the proposed offerings or workflows have already been implemented or released.

It is based on two sources:

- [Original concept](./concept.md): the internal proposal, including the initial personas, resource architecture, and skill design principles.
- [Public presentation script](./presentation-script.md): the public explanation, updated 17 October 2026, including the agreed terminology and subsequent product decisions.

The presentation explicitly takes precedence over the original concept. This document follows that precedence, retains compatible background detail, and identifies proposals whose implementation is still undecided. The current direction for this repository is a public skill that ties the kit together; building that skill follows review of this document.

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

The original concept called this role the Interop Compliance Officer. The public framing is **interop governance**, describing a responsibility without requiring a particular job title. In this context, compliance means conformance with interoperability definitions and conventions.

## What the kit and the public skill are

The **kit** is the overall combination of agent guidance, cooperating modules, tools, templates, and connections to supporting knowledge sources and products.

The **public skill** is the guidance an end user's AI agent loads to work with that kit. It tells the agent how to understand the task, discover the relevant environment and rules, consult the right sources, use supported tools, and verify what it builds. It can include supporting scripts for repeatable operations.

The skill connects resources that have their own ownership and lifecycle. Official documentation remains maintained as documentation. The Experience Hub maintains interop.io's distilled production knowledge. Each organization maintains its Governance Repository. Tools, packages, and templates provide the supported execution mechanisms.

Publishing the skill does not make the Hub's restricted content or an organization's repository public. Access to those resources remains separate from access to the skill; the connection and authorization mechanisms still need to be specified.

### Three cooperating modules

| Module | Main responsibility | Contribution during a task |
| --- | --- | --- |
| Engineering | Help the agent find authoritative information, use supported tools, and run and inspect what it builds. | Product and API guidance, scaffolding, platform discovery, application registration, launch, inspection, and debugging. |
| Governance & Customization | Connect development to the organization's definitions and choices, and help maintain their source. | Retrieve and apply types and rules, support customization decisions, validate applications, and help build and administer the Governance Repository. |
| AI Integration | Help add AI capabilities to platforms and applications using io.Intelligence and the existing AI Dev Kit. | Guidance for io.Assist, AI Web, MCP Web, MCP HTTP, Working Context, Code Mode, and relevant templates. |

These modules cooperate within a task. Governance informs engineering from the beginning. AI Integration contributes when AI functionality is part of the requested outcome. An application-building task can therefore use all three without requiring the user to treat them as unrelated activities.

The original concept proposed three separate skills, with packaging to be decided through agent-performance testing. The later presentation establishes one kit with three modules, and this repository is intended to provide its public skill. The internal file layout, supporting skills if any, and reuse of the existing AI Dev Kit remain implementation decisions.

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

Supported CLI tools, scripts, and templates provide consistent ways to perform the operations they support. The original concept anticipates starting points across offerings such as io.Connect Desktop, io.Connect Browser, io.Manager, and io.Bridge. The presentation also allows teams to extend the official starting points with their own templates.

The sources do not define a complete tool inventory or guarantee a particular command or template for every product. Those details must be established when implementing the skill.

### Interop Experience Hub

The Interop Experience Hub is a planned interop.io offering that brings together lessons from more than fifteen years of interoperability in production.

Its source material includes issue histories, implementation methodologies, internal documentation and guides, maturity models, and support discussions. The original concept specifically mentions Jira records and Microsoft Teams support discussions. This material is to be collected and distilled into practical guidance.

The public presentation establishes that:

- The guidance is available to authorized people and their AI agents.
- Material is anonymized, with proprietary customer information excluded.
- The Hub adds practical implementation and troubleshooting experience alongside authoritative product documentation.
- The Pro Kit makes relevant experience available in the context of the task.

The concept describes the knowledge base as privately managed. The sources do not specify its access protocol, authentication, deployment, or commercial arrangements.

### Interop Governance Repository

The Interop Governance Repository is a planned product that gives each organization a centralized, maintained home for its interoperability knowledge. Teams and agents use the same definitions while building and validating applications and platforms.

#### Repository contents

A data type definition can include a name, schema, description, required identifiers, examples, and relevant metadata.

A rule can describe expected behavior, its applicable context, and relevant metadata. Examples include when to publish context, which exchange pattern to use, and how to expose an action. The original concept also identifies rule categories covering methods, context and channels, interoperability and FDC3 intents, preferences, application definitions, acceptable interoperability behavior, and other organization-specific conventions.

These categories describe the intended breadth of the repository. They do not yet define its final schema or imply that every organization must use every category.

#### Setup and administration

The public presentation commits to the direction of providing packages for creating a repository, suggested defaults that an organization can adapt, and an administration UI for maintaining its contents.

The original technical proposal describes:

- A frontend library providing interfaces for managing the knowledge.
- A configurable backend library providing a server, storage, and APIs.
- CLI support for initializing and managing a repository.
- Programmatic access for retrieving, updating, and managing its contents.
- Publication of the repository packages to npm.

These are architectural proposals retained as background. Package boundaries, deployment and storage models, API contracts, and CLI commands remain to be defined.

#### The kit's two roles

For application and platform builders, the kit connects to the repository, retrieves the relevant definitions, applies them during development, and uses them when validating ready applications.

For repository owners and administrators, the kit helps create the repository from packages and suggested defaults, maintain its types and rules, and administer it over time. Administrators also have a UI for this work.

The same instrument definition should therefore inform both implementation and validation. Suggested defaults provide a starting point for an organization establishing its governance strategy; established organization-specific definitions guide work in an existing environment.

#### Governance and customization

The module's scope also includes the choices that shape the organization's platform behavior and experience. This connects governance to platform configuration and UI customization work.

The sources explicitly describe the repository as storing data types and rules. They do not establish that it stores every platform configuration or customization artifact. How broader customization choices are represented and discovered remains an implementation decision.

## Engineering and the practical development loop

Engineering must carry knowledge through to observable behavior in the target environment. The intended workflow is:

1. **Understand the task and environment.** Identify the application or platform being worked on, its intended workflow, relevant organization definitions, and the information still needed from the user or available resources.
2. **Find the platform.** Discover the target io.Connect environment. For experimentation, a supported development-only environment can also be used. The original concept includes helping start a simple environment for this purpose.
3. **Build or modify the application.** Use appropriate documentation, tools, templates, Hub guidance, and repository definitions together.
4. **Install or register the application.** Supply its application definition, URL, and the configuration required for the platform to recognize and launch it.
5. **Launch it inside io.Connect.** Run it in the environment where it is intended to participate in the workflow.
6. **Inspect and debug.** Observe interactions with other applications: whether the expected context arrives, actions invoke the appropriate capabilities, and the application responds correctly.
7. **Validate and iterate.** Check the result against the relevant repository definitions and rules, address issues, and repeat the necessary parts of the loop.

This is the intended capability, rather than a specification of an existing automation interface. The mechanisms for platform discovery, registration, launch, inspection, and validation still need to be identified and implemented.

The skill must distinguish an observed result from an unverified expectation. Generated code alone does not demonstrate that the application launches in the platform or interoperates correctly. Validation needs both the relevant definitions and evidence appropriate to the behavior being checked.

## AI Integration

AI Integration builds on the existing **io.Intelligence AI Dev Kit**. The concept identifies its documentation guidance, template materializer script, and official templates as foundations to reuse.

The public presentation describes the following areas:

| Capability | Intended use |
| --- | --- |
| io.Assist | Start with an assistant experience and customize its interface and functionality. |
| AI Web | Build custom chat or ambient AI experiences. |
| MCP Web and MCP HTTP | Make appropriate application capabilities available as tools to the AI experience. |
| Working Context | Provide awareness of the active workspace, application state, shared context, and other relevant signals when made available. |
| Code Mode | Let AI discover available functions and compose tool calls in code for workflows with multiple steps. |

For example, an assistant can use the context of the instrument the user is already working with when the platform makes that context available. The builder uses the kit to bring the relevant capabilities into the application or platform.

Two agent roles are involved: the development agent using the Pro Kit, and the AI experience being built into the resulting product. The skill needs to guide the former in implementing capabilities for the latter.

The original concept favors CLI tools and deterministic scripts for the development agent's operations and discourages introducing MCP servers as an alternative tool-access approach. The later presentation explicitly includes MCP integration in the product being built. Read together, these establish a preference for supported CLI/script workflows during development while including MCP Web and MCP HTTP as AI Integration capabilities. The original statement should not be carried forward as a blanket exclusion of MCP functionality.

## Principles for the public skill

The sources establish the following design principles and expected behaviors:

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

The presentation uses the request: “Build an instrument research app for our platform.” It illustrates the cooperation between the modules and resources:

1. The agent establishes the target environment and intended workflow. It retrieves the approved instrument type and context-exchange rules from the organization's Governance Repository, and consults relevant Experience Hub guidance.
2. Engineering uses a suitable template and the appropriate io.Connect APIs to build the application. The organization definitions and practical guidance inform implementation choices.
3. If the requested application includes AI functionality, AI Integration contributes the relevant io.Intelligence guidance and starting points.
4. The agent registers the application, launches it inside the platform, and inspects its behavior alongside an existing application.
5. It runs validation checks against the repository's rules, uses the results to address issues, and verifies the affected behavior again.

The same maintained knowledge guides implementation and checking. This is an illustrative target workflow from the presentation, rather than a record of a completed live demonstration.

## Distribution and maintenance

The original distribution proposal is to make the skill available through major AI agent providers, including OpenAI, Anthropic, and Google, using their appropriate marketplaces or distribution channels. It also proposes distribution through Vercel's `npx skills` tooling for AI coding agents. These are intended channels, not a statement of current publication or compatibility.

The supporting resources have separate maintenance responsibilities:

- Official product documentation continues to be maintained through its normal process.
- Official tools, scripts, and templates need to remain compatible with the products and operations they support.
- interop.io distills and maintains the Experience Hub's knowledge privately, with the access and content boundaries described above.
- Repository packages are intended to be published and maintained as product resources; each organization maintains its own repository contents and adapts defaults to its needs.
- The public skill maintains the guidance that connects these resources into usable workflows.

The kit's usefulness depends on those connections staying aligned as products, tools, and organization definitions evolve.

## Terminology and evolution from the original concept

| Original concept | Current framing | Consequence for the skill |
| --- | --- | --- |
| Interop Compliance and Conventions | Governance & customization | Include shared rules and organization-specific choices in the understanding of a coherent environment. |
| Platform Engineer / Platform Builder | Platform team | Cover ownership and the full platform lifecycle. |
| Application Developer | Application builders | Support business applications that participate in the organization's environment. |
| Interop Compliance Officer | Interop governance | Describe a responsibility that can overlap with other roles. |
| Interop Compliance Repository (ICR) | Interop Governance Repository | Use the current product name for the organization's maintained types and rules. |
| Interop Experience Center | Interop Experience Hub | Use the current name and the public description of authorized access to anonymized, distilled experience. |
| Three candidate skills | One kit with three cooperating modules | Present a coherent public entry point and keep internal packaging open to implementation and evaluation. |
| Three engineering resources | Four engineering resources | Include the Governance Repository directly alongside documentation, tools/templates, and the Hub. |
| CLI-first guidance excluding MCP server knowledge | CLI/script development workflows plus explicit product MCP capabilities | Preserve supported execution guidance while covering MCP integration in AI experiences. |

Current terminology should be used in the public skill. Historical names are retained here to explain the source material.

## Decisions still needed before implementation

The product direction is clear, but the sources leave important mechanics open:

- **Skill structure and initial scope:** module layout, reuse of the existing AI Dev Kit, initial supported tasks, platforms, product versions, and agent hosts.
- **Resource discovery and access:** documentation entry points, Hub access, repository discovery, connection configuration, authentication, and authorization.
- **Tool inventory:** available official CLI commands, scripts, templates, organization-template discovery, and the operations each supports.
- **Runtime workflow:** how the agent discovers or starts a platform, registers and launches applications, inspects behavior, and manages the development environment.
- **Governance implementation:** repository schemas, package and API boundaries, administration capabilities, suggested defaults, and representation of customization choices.
- **Validation:** supported rule types, automated checks, behavior that requires runtime observation, and how results and incomplete checks are reported.
- **Unavailable resources:** how the agent proceeds when the Hub, a Governance Repository, or a runnable platform is unavailable, and which claims it can substantiate in that situation.
- **Distribution and evaluation:** installation and update paths, release channels, and representative tasks for assessing agent performance and module cooperation.

These are implementation decisions, not additional capabilities promised by the source material. They should be resolved against the intended outcomes described here when work on the skill begins.
