# Interop AI Pro Kit — Presenter script

**Presenter:** Kalin Kostov  
**Companion deck:** `../interop-ai-pro-kit-public/` — 18 slides  
**Updated:** 17 October 2026

This script follows the public deck and the agreed product terminology. The original concept supplies background; the subsequent presentation decisions take precedence. Leslie has already delivered the broader interop.io AI introduction before this talk begins.

Read the body as spoken narration. *Italic text in square brackets is a presenter cue, not spoken copy.* Each **Reveal** cue corresponds to one press of Right Arrow or Space. Move to the next slide at the next heading. Slides without reveal cues are already fully visible.

## Slide 1 — Interop AI Pro Kit

*[Begin after Leslie’s handover. Keep the opening brief.]*

Thanks, Leslie.

I’m going to focus on the professionals who build and maintain your platform: the platform team, application builders, and the people responsible for interoperability governance.

We’re developing the Interop AI Pro Kit to help their AI agents work with knowledge of interop.io and of the particular platform your organization runs.

To explain how that fits together, let’s start with the environment those professionals are building.

## Slide 2 — Three foundations. One coherent platform.

There are three foundations to a working interoperability environment.

*[Reveal: Platform.]*

First, the platform itself: io.Connect Desktop or Browser, together with the services your organization needs. That could include io.Manager, io.Bridge, io.Insights and adapters. This is the environment that hosts and coordinates the work.

*[Reveal: Applications.]*

Second, the applications. These deliver the business capabilities people use every day. Different teams can build them, using different technologies, and they still need to participate in the same environment.

*[Reveal: Governance & customization.]*

Third, governance and customization. These define the shared language, the expected behavior, and the choices that make the platform yours.

For example, which data types do your applications exchange? How do they exchange them? What should happen when a user selects something or invokes an action?

Those decisions connect the platform and its applications into a coherent working environment. Let’s make that concrete.

## Slide 3 — Connected apps need a shared language.

Imagine a user selecting an instrument in a research application and expecting a trade application to understand that selection.

*[Reveal: Your shared contract.]*

Your organization needs to define two things.

The first is what gets exchanged: the instrument type, the identifiers it requires, and the structure of the context.

The second is how it gets exchanged. In this workflow, should the selection update workspace context, go through a channel, or be passed through a method or an intent?

The right choice depends on the workflow. What matters is that both applications follow the same agreement.

*[Reveal: Trade app.]*

Now the trade application can interpret the selection and respond appropriately.

As you add more applications, that shared contract lets teams build independently while keeping the overall experience consistent. And somebody needs to define, implement and maintain that agreement.

## Slide 4 — Three responsibilities shape your platform.

That brings us to the professionals this kit is designed to support.

*[Reveal: Platform team.]*

The platform team builds and owns the environment, including its configuration, customization and lifecycle.

*[Reveal: Application builders.]*

Application builders deliver business functionality that works within that environment.

*[Reveal: Interop governance.]*

And interop governance maintains the shared definitions and rules, and validates that applications follow them.

These are responsibilities. One person or team may cover several of them. Across all three, the AI agent needs to understand both the products and the organization’s way of using them.

Let’s look at the work involved in each.

## Slide 5 — Make the platform your own.

*[Reveal: Build.]*

For the platform team, the work starts with building: bootstrapping the platform and getting the environment in place.

*[Reveal: Extend & Customize.]*

Then comes extending and customizing it. That includes services, plugins and interceptors that change platform behavior, as well as the experience users see: workspaces, home, launchpad, notifications and other platform interfaces.

*[Reveal: Configure & integrate.]*

The team also owns the configuration. That includes the platform and Gateway configuration, and connecting the interop.io services the organization uses.

*[Reveal: Deploy & maintain.]*

And this continues throughout the lifecycle: managing environments, deploying changes, handling upgrades and maintaining the platform over time.

An AI agent helping this team needs practical knowledge across that whole lifecycle, together with the organization’s own requirements and design choices.

## Slide 6 — Build an app that belongs.

Application builders start with a business capability they want to deliver. They choose the technology that fits and use io.Connect APIs to make the application participate in the platform.

*[Reveal: Use your conventions.]*

That means reading and sharing the expected data types through the agreed flows. In our instrument example, the application uses the instrument definition and exchange pattern the organization has established.

*[Reveal: Describe the application.]*

It also means maintaining the application definition and configuration: how the application launches, the properties it needs, and the interoperability capabilities it exposes.

*[Reveal: Expose useful actions.]*

And where it makes sense, the builder can expose methods or intents that become useful tools for AI experiences through the platform’s MCP integration.

The application should then be demonstrated alongside existing applications. That gives the builder evidence that the business capability participates correctly in the environment it was built for.

## Slide 7 — Keep your platform speaking one language.

The governance responsibility gives those builders a common reference.

*[Reveal: Define the types.]*

First, define and maintain the data types: their structures, required identifiers, descriptions and examples. These are definitions of the information applications exchange.

*[Reveal: Define the behavior.]*

Second, define the interoperability rules. When should an application publish context? Which exchange pattern should it use? How should it expose an action?

*[Reveal: Validate the apps.]*

Third, validate applications against those definitions and rules. The agreement needs to be reflected in the behavior of the applications people actually run.

This knowledge needs a maintained home that people and agents can use. That is the role of the Interop Governance Repository, which I’ll introduce shortly.

With those responsibilities established, we can look at what an AI agent needs to help with them.

## Slide 8 — Your AI needs to know your platform.

There are two things we need to give the agent.

*[Reveal: Relevant knowledge.]*

The first is relevant knowledge: how interop.io products work, the practical experience of implementing them, and the conventions and choices that define your platform.

An agent may understand an API and still need to discover which instrument type your organization uses, or which exchange pattern your platform expects.

*[Reveal: Practical capability.]*

The second is the ability to do the work: create the application, install it into the environment, launch it, and inspect and debug its behavior.

The Pro Kit is designed to bring those two things together, so the agent can use the right knowledge while carrying out the development task.

## Slide 9 — One kit. Three cooperating modules.

We organize that support into three cooperating modules within one kit.

Engineering helps the agent find the right information, use supported tools, and run and inspect what it builds.

Governance & Customization connects that work to your organization’s definitions and choices. It helps apply the rules, validate applications, and maintain the repository that holds those rules.

AI Integration helps when the application or platform needs AI capabilities, building on io.Intelligence and the existing AI Dev Kit.

These modules work together during a task. Your rules inform engineering from the beginning, and AI Integration contributes when the task calls for it.

A major part of that cooperation is connecting two sources of knowledge.

## Slide 10 — Our experience. Your interoperability rules.

We’re developing two new offerings to provide that foundation.

The first is the **Interop Experience Hub**. This brings together interop.io’s knowledge and lessons from more than fifteen years in production.

*[Reveal: Interop Governance Repository.]*

The second is the **Interop Governance Repository**. Each organization has its own centralized knowledge base for its data types and interoperability rules.

*[Reveal: Linked by the Interop AI Pro Kit.]*

The Pro Kit will connect to both and apply their knowledge together: the experience we have accumulated, alongside the definitions your organization maintains.

That connection will guide application development, platform building and validation. Let me introduce each offering, starting with the Hub.

## Slide 11 — Build on 15+ years of interoperability experience.

Imagine starting your next platform or application with access to the lessons learned over more than fifteen years of interoperability in production.

Over that time, we’ve helped teams build, operate and support enterprise environments. We’ve worked through integration problems, investigated unexpected behavior, developed implementation approaches, and helped customers evolve their platforms.

Much of that experience is recorded: in issue histories, implementation methodologies, internal guides, maturity models and support discussions.

*[Reveal: Interop Experience Hub.]*

We’re bringing that knowledge together in the Interop Experience Hub, a major new offering from interop.io.

We’re collecting and distilling the material into practical guidance that authorized people and their AI agents can use. The material is anonymized, with proprietary customer information excluded.

For a builder, this means being able to draw on lessons from real implementations when making a decision or investigating a problem. The official documentation explains product capabilities; the Hub adds the experience of using those capabilities in production.

The Pro Kit will make that experience available in the context of the task. The other part of that context comes from your organization.

## Slide 12 — Your rules. One maintained repository.

The Interop Governance Repository is a new product that gives your organization a centralized home for its interoperability knowledge.

It stores and maintains your data types and rules. A type definition can include a schema, a description and examples. A rule can describe how applications use context, channels, methods or intents in a particular workflow.

The repository is personal to your organization, and your teams build against the same maintained definitions.

The first step is creating it. We’ll provide the packages needed to set up a repository, with suggested defaults as a starting point. Your organization can adapt those defaults to its needs.

*[Reveal: Administer.]*

Organization admins will have a UI for administering the repository and maintaining its contents as the platform develops.

*[Reveal: Connect.]*

The Pro Kit will know how to connect to your repository. It can then retrieve the relevant definitions when helping build an application or a platform, and use those rules when running validation checks on ready applications.

The Pro Kit will also be able to help build, maintain and administer the repository itself. We’ll return to those two roles in a moment.

First, let’s look at how engineering uses these resources together.

## Slide 13 — Four resources. One informed agent.

Engineering brings four resources into the task.

Official documentation remains the authoritative source for product behavior and APIs. The kit guides the agent to the relevant documentation as it works.

Official tools and templates give it supported ways to get started and perform repeatable tasks. Your team can extend those starting points with its own templates. Defined scripts and CLI tools give the agent a consistent way to carry out the operations they support.

The Interop Experience Hub adds practical lessons from production.

And your Interop Governance Repository supplies the maintained types and rules that apply in your environment.

Together, these resources help the agent work out what the product supports, how to carry out the task, what experience can inform the approach, and which organization-specific rules to follow.

That knowledge then needs to carry through to running the application.

## Slide 14 — Run what you build. Inspect how it behaves.

This is the development loop we want the Pro Kit to support.

Start by finding the platform the application is being built for. For experimentation, there can also be a supported development-only environment.

*[Reveal: Install the app.]*

Next, install or register the application in that environment. That includes its application definition and URL, and the configuration needed for the platform to recognize and launch it.

*[Reveal: Launch it.]*

Then launch the application inside io.Connect, in the environment where it will participate in the workflow.

*[Reveal: Inspect & debug.]*

Now inspect its behavior alongside other applications. Does the expected context arrive? Do actions invoke the right capabilities? Does the application respond correctly to the workflow around it?

Those observations guide debugging and further changes. The intended loop covers finding the environment, registering the app, launching it and inspecting the result. Successful integration is something the builder can observe.

The governance module provides the maintained rules to use throughout that process.

## Slide 15 — Use your rules. Maintain their source.

The Pro Kit has two roles in relation to the Governance Repository.

For application and platform builders, it connects to the repository and retrieves the relevant definitions. It uses those types and rules to guide development, then runs validation checks on ready applications.

So the instrument type used during implementation is also part of the reference used to check the result.

*[Reveal: Build & administer the repository.]*

For the people who own the repository, the Pro Kit can help create it from the packages and suggested defaults, maintain the data types and rules, and administer it over time.

Organization admins can use the UI, and the Pro Kit can assist with the work of maintaining that shared source.

Both roles connect back to the Experience Hub. The organization’s rules and the lessons from production inform the work together. Your team also defines the customization choices that shape the platform’s behavior and experience.

With that foundation in place, the same kit can help when the task involves AI capabilities inside the platform or its applications.

## Slide 16 — Build AI experiences for your platform.

This is where the AI Integration module comes in. It builds on the existing io.Intelligence AI Dev Kit and supports several kinds of work.

You might start with io.Assist and customize its interface and functionality. Or you might build a custom chat or ambient experience using AI Web.

*[Reveal: Connect through MCP.]*

You can connect application capabilities through MCP Web or MCP HTTP, making the appropriate tools available to the AI experience.

*[Reveal: Add context awareness.]*

Working Context gives that experience awareness of the environment around the user: the active workspace, application state, shared context and other relevant signals.

For example, an assistant can use the context of the instrument the user is already working with, when that context is made available, instead of requiring the user to describe it again.

*[Reveal: Use Code Mode.]*

Code Mode lets the AI compose tool calls in code for workflows with multiple steps. The agent can discover available functions and combine them into the operation the task requires.

The Pro Kit will guide builders in bringing these capabilities into their application or platform. The existing AI Dev Kit already provides documentation guidance and official application templates as a foundation.

Let’s bring the pieces together in one development example.

## Slide 17 — From a request to an app that fits.

*[Treat this as an illustrative workflow. Do not switch to a live demo.]*

The request is: “Build an instrument research app for our platform.”

First, the agent needs to understand what that means in this organization. It connects to the Governance Repository for the approved instrument type and the rules for exchanging that context. It also draws on relevant guidance from the Experience Hub.

*[Reveal: Build.]*

It then uses a suitable template and the appropriate io.Connect APIs to implement the application. The organization’s definitions and the Hub’s practical guidance both inform those decisions.

If the request includes an AI capability, the AI Integration module contributes the relevant guidance too.

*[Reveal: Verify.]*

Then the agent installs the application, launches it in the platform, and inspects it alongside an existing application. It runs validation checks against the repository’s rules and uses the results to address issues.

That is the development workflow we’re building toward: the same maintained knowledge helps guide the implementation and check the result in the environment it is intended for.

## Slide 18 — Your platform. Your AI. Our experience.

*[Pause briefly. Leave the closing slide on screen.]*

Thank you.
