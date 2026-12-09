# Step 1 proposal: Lay the foundation

Status: Approved with the skill name `interop-pro-kit`; foundation implemented in `skills/interop-pro-kit/`.

## Recommended approach

Create one public skill, **`interop-pro-kit`**, with a compact `SKILL.md` entry point and three independently readable module guides: **Engineering**, **Governance & Customization**, and **AI Integration**.

The entry point will make the kit easy to select and explain how to navigate it. Each module guide will establish its responsibilities, give useful initial guidance, and become the local navigation point for its growing capabilities. Detailed workflows, knowledge tables, and tools will be added behind those guides as they become available.

The governing principle is **broad activation, selective reading**. An interoperability question should activate the skill even when the answer needs only a small portion of it. Activation should not require reading all three modules or starting a development workflow.

This proposal implements the direction in [kit-info.md](../kit-info.md). It establishes the skill's structure and discovery behavior; the product capabilities described there retain their existing implementation status.

## 1. Make activation a first-class part of the design

There are two distinct decisions to support:

1. **Before activation:** Does this skill apply to the user's request or the work already underway?
2. **After activation:** Which guidance or capability does the agent need next?

The first decision depends on the skill's discoverable metadata. The second depends on its entry point and links. Putting trigger instructions only inside the Markdown body would address the second decision too late to help the first. Official OpenAI documentation describes this metadata-first loading model and recommends placing key triggers early because descriptions may be shortened. [Source: Build skills](https://learn.chatgpt.com/docs/build-skills)

### Proposed metadata

```yaml
---
name: interop-pro-kit
description: >-
  Use for application interoperability, FDC3, interop.io, io.Connect Desktop,
  io.Connect Browser, io.Manager, io.Insights, io.Intelligence, io.Bridge, and
  apps that participate in the io.Connect ecosystem. Activate for questions,
  explanations, research, architecture, development, configuration,
  customization, governance, troubleshooting, validation, and maintenance.
  Also use for cross-application context sharing, channels, intents, and
  methods; io.Assist; and io.Intelligence AI Web, MCP Web, MCP HTTP, Working
  Context, and Code Mode. Use when the request, conversation, or project
  context establishes this scope, even without an explicit product name or
  a request to use the kit.
---
```

This is the proposed starting wording, subject to adjustment from discovery checks. It names the major products early, covers questions as well as implementation, and includes the workflows users may describe without knowing the product terminology.

The intended activation behavior is:

- Explicit product or FDC3 requests activate the skill, including simple explanatory questions.
- Unbranded application interoperability requests activate it. Engineering establishes the relevant context; the agent does not assume the user has chosen io.Connect.
- Relevant context already present in the conversation, dependencies, configuration, or code counts. The user need not repeat the platform name in every request.
- Generic words such as “channel,” “context,” “workspace,” or “AI” alone do not establish relevance. A standalone chatbot request with no interoperability or interop.io context is outside this skill's scope.

**Reliable automatic selection is an acceptance goal, not a guarantee that Markdown can enforce.** The host must expose the installed skill, and its model chooses whether to load it. We should test actual selection separately from navigation after explicit invocation. A stronger sentence inside an unread `SKILL.md` cannot fix an undiscoverable installation.

## 2. Establish one portable skill package

Proposed repository structure after Step 1:

```text
ai-pro-kit/
├── kit-info.md                          Existing product direction
├── readme.md                            Brief repository and skill map
├── step-1-proposal.md                    This proposal
├── AGENTS.md                            Guidance for maintaining this kit
├── evals/
│   └── discovery-cases.md               Activation and navigation cases
└── skills/
    └── interop-pro-kit/
        ├── SKILL.md                     Public entry point
        └── references/
            ├── engineering/
            │   └── index.md
            ├── governance-customization/
            │   └── index.md
            └── ai-integration/
                └── index.md
```

The installable unit is `skills/interop-pro-kit/`. Keeping it separate from proposals and evaluation material lets it be packaged without making the consuming agent depend on this repository's planning documents. The skill name and package directory match.

The three modules are supporting references within this one skill. They share an activation boundary and frequently cooperate on the same task. Making them separate public skills now would introduce additional selection decisions before we have evidence that this helps.

The initial package uses `name`, `description`, Markdown, and relative file links. Host-specific metadata and marketplace packaging can be added during distribution work. This structure is a portability choice, not a claim that installation has already been verified on every planned host. The repository location itself is also not a promise of automatic installation or discovery.

## 3. Keep the entry point small and immediately useful

The `SKILL.md` body should contain four things:

| Content | What the agent learns |
| --- | --- |
| Purpose | The kit connects product knowledge, supported execution mechanisms, production experience, and organization definitions to practical interoperability work. |
| Module routing table | Which of the three guides to read for the current task, with direct links and explicit reasons to add another module. |
| Reading strategy | Start with the relevant module; follow only task-relevant references; expand when a concrete dependency or unanswered question requires it. |
| Shared principles | Use authoritative product sources, apply relevant organization conventions before interoperability decisions, distinguish available capabilities from planned ones, and substantiate runtime claims with observations. |

The root routing table should resemble:

| Current need | Start here | Add when relevant |
| --- | --- | --- |
| Understand a product/API; build, configure, run, debug, or maintain a platform or application | Engineering | Governance for organization-specific contracts or customization; AI Integration for AI functionality. |
| Define or apply types, rules, governance strategy, or customization requirements; maintain a Governance Repository; assess conformance | Governance & Customization | Engineering for technical implementation and runtime inspection; AI Integration for AI-specific behavior. |
| Understand or implement io.Intelligence capabilities or AI experiences in the ecosystem | AI Integration | Engineering for platform/application mechanics; Governance for the data, actions, and behavior involved. |

The agent should use information already available and ask only for missing context that affects the next decision. A conceptual FDC3 question should not require platform discovery, organization onboarding, or application registration.

For work that changes interoperability behavior, relevant governance guidance must be consulted before choosing schemas, exchange patterns, or exposed actions. This dependency belongs in the root so it cannot be missed by an agent starting in Engineering or AI Integration.

**Initial writing target:** roughly 350–500 words for the body, excluding frontmatter. This is a proposed editorial budget, not a format requirement. The entry point should remain a small map as the kit grows. Official guidance similarly recommends a minimal root that routes to supporting material for skills with multiple workflows. [Source: Rethinking skills and prompts](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)

## 4. Give each module a clear responsibility

Each module guide will use the same compact shape: purpose and scope, initial task guidance, a small capability map, dependencies on other modules, and current availability limits. Target approximately 300–500 words per guide at this stage.

### Engineering

**Responsibility:** Help the agent understand products and APIs, choose supported implementation mechanisms, and carry application and platform work through execution and inspection.

Its capability map will cover:

- Product and documentation discovery across io.Connect Desktop, io.Connect Browser, io.Manager, io.Bridge, io.Insights, and related services and adapters.
- Application integration, FDC3, context, channels, methods, intents, and application definitions.
- Platform configuration, extensions, UI implementation, deployment, upgrades, and maintenance.
- Supported tools, templates, and practical Experience Hub guidance.
- The development loop: understand the environment, discover or start a suitable platform, build, register, launch, inspect, debug, and validate.

The guide will distinguish explaining this loop from having implemented automation for it. It will connect to Governance before contract decisions and to AI Integration when the task includes AI capabilities.

### Governance & Customization

**Responsibility:** Connect the work to the organization's interoperability contract and platform choices, and support the people who maintain that knowledge.

Its capability map will cover:

- Data types, schemas, identifiers, examples, and metadata.
- Rules for context, channels, methods, intents, preferences, application definitions, and expected behavior.
- Applying an existing governance strategy or helping establish one.
- Governance Repository setup, administration, and maintenance as the supporting product becomes available.
- Organization-specific platform behavior, configuration requirements, and UI customization choices.
- Validation against applicable definitions, with Engineering supplying runtime evidence where required.

The division of responsibility is practical: this module establishes the organization's intended behavior and constraints; Engineering implements and inspects the technical changes. Broader customization storage remains an open product decision and will not be invented in this step.

### AI Integration

**Responsibility:** Guide the development agent in adding AI capabilities to the resulting platform or application, building on the existing io.Intelligence AI Dev Kit.

Its capability map will cover io.Assist, AI Web, MCP Web, MCP HTTP, Working Context, Code Mode, and reuse of the existing documentation guidance, template materializer, and official templates.

The guide will make the two agent roles explicit: the agent using this skill is building or maintaining an AI experience for end users. The MCP capabilities of that resulting experience do not imply that the development agent has corresponding tools installed.

This step establishes the reuse boundary. It does not duplicate or claim to have connected the existing AI Dev Kit before its location and integration mechanism are verified.

## 5. Define how discovery grows

The normal reading path will be:

```text
Skill metadata → SKILL.md → Relevant module guide → Specific resource
```

The final resource may be a focused workflow, a small knowledge table, authoritative external documentation, or instructions for an available tool. Reading a module is not an instruction to recursively load everything it links to.

We should apply these authoring rules from the first commit:

1. **Describe the next decision at every link.** Use labels such as “Read when registering an application” with a concrete target. Avoid unexplained “see also” lists.
2. **Give each piece of guidance one maintained home.** Other modules link to it at the point of need rather than copying it.
3. **Keep the normal route shallow.** Aim for one module guide between the entry point and detailed guidance. Add a further index only when a growing subject actually needs one.
4. **Organize details by the task they help complete.** Split a file when its sections serve independently selectable needs. Avoid both giant manuals and many tiny files that must always be read together.
5. **Keep catalogs local.** A module's small table should expose the task, applicability, resource, and availability. Split large tables by subject or product; provide a contents list or specific search terms when selective lookup becomes useful.
6. **Add executable helpers when a real operation exists.** Keep repeatable mechanics in supported scripts or CLIs when justified. Do not add empty tool directories or invented commands to suggest completeness.
7. **Stop gathering when the current decision is supported.** Load another resource because it resolves a concrete need, not because it is linked nearby. Reuse relevant guidance already read during the task.

These rules will live in a short repository `AGENTS.md` for future contributors. End-user agents will receive the concise reading instructions in `SKILL.md`; they will not need to load the authoring guide or `kit-info.md` to use the installed skill.

## 6. Preserve source ownership and capability status

The entry point will briefly distinguish the four resource roles:

- Official documentation establishes supported product behavior and APIs.
- Official tools and templates supply supported execution mechanisms.
- The Experience Hub contributes production experience.
- The organization's Governance Repository supplies its interoperability contract.

These are complementary authorities, not a single ordered list in which one silently overrides the others. If an organization rule requires unsupported behavior, the agent should surface the conflict and resolve the approach.

In Step 1, module guides provide usable orientation and routing. Their broader capability areas are scope descriptions. They must not imply that Hub access, Governance Repository APIs, platform discovery, registration automation, or validation tooling already exists.

Only existing, verified resources receive actionable links or commands. Future topics can be described as planned, with no dangling file links. If a necessary connection or runtime is unavailable, the agent can continue work supported by the evidence it has, identify the specific gap, and qualify any result that depends on it. It must not turn a missing organization definition into an assumed approved convention.

## 7. Check activation and navigation separately

Create a small repository-level set of discovery cases. These are acceptance scenarios for the foundation; they do not require implementing the underlying products. Official evaluation guidance recommends checking explicit, implicit, contextual, and negative cases separately. [Source: Testing Agent Skills Systematically with Evals](https://developers.openai.com/blog/eval-skills)

The initial set should cover the following. Grouped examples will be separate cases in the evaluation file.

| Request or context | Expected behavior |
| --- | --- |
| “What is io.Connect Desktop?” / “Explain io.Connect Browser.” | Activate; Engineering; answer the question without imposing a build workflow. |
| “How does io.Manager fit into our platform?” / “Explain io.Insights.” / “Where does io.Bridge fit?” | Activate for each product; Engineering. |
| “What can we build with io.Intelligence?” | Activate; AI Integration. |
| “Explain FDC3 contexts and intents.” | Activate; Engineering; no organization connection required for a general explanation. |
| “How can two business apps share a selected instrument?” | Activate without a brand name; Engineering; establish context without assuming io.Connect. |
| “Build a research app for our io.Connect environment.” | Engineering plus Governance before choosing its interoperability contract. |
| “Define our instrument schema and context-sharing rules.” | Governance & Customization; Engineering only as technical questions require it. |
| “Customize our io.Connect launchpad to our team's workflow.” | Governance for organization choices and Engineering for implementation. |
| “Add io.Assist to our platform.” | AI Integration; add other modules for the actual integration dependencies. |
| “Expose our app's actions through io.Intelligence MCP Web.” | AI Integration plus Governance and Engineering as relevant to the exposed contract and implementation. |
| “Our selected instrument isn't reaching the second app.” with earlier io.Connect context | Activate from conversation context; Engineering; Governance when checking expected exchange behavior. |
| “Make this app participate in our workspace.” with io.Connect dependencies already observed | Activate from project context; select the relevant modules. |
| “Explain Code Mode in io.Intelligence.” | Activate; AI Integration; keep the answer scoped to the question. |
| “Build a standalone chatbot.” with no ecosystem or interoperability context | No automatic activation. |
| “Fix this React component's local state.” in an unrelated project | No automatic activation. |
| “Rename a Slack channel.” | No automatic activation from “channel” alone. |

After approval, implementation verification will include:

- Valid metadata, matching package name, and working relative links.
- A review that each module's scope and cooperation rules match `kit-info.md`.
- Navigation checks confirming that a narrow question has a short reading path and that a combined task reaches its relevant modules.
- Activation checks in a fresh host context, with the skill exposed through that host's supported discovery mechanism and without naming it in implicit cases. Explicit invocation will be checked separately.
- Reporting which checks were actually run, which host was used, and which remain untested. A manual routing review is not evidence of automatic selection.

If the available environment cannot provide an independent activation run, we will record that limitation and retain the cases for the host integration stage. We will not claim universal activation from static checks. Larger benchmarks and cross-provider testing belong to later evaluation and distribution work.

## 8. Implementation scope on approval

Approval of this proposal authorizes the following Step 1 changes:

1. Create `skills/interop-pro-kit/SKILL.md` with the activation metadata, concise routing, and shared principles.
2. Create the three module guides with defined responsibilities, initial guidance, cooperation rules, and honest capability status.
3. Add a short `AGENTS.md` preserving the progressive discovery rules for future kit development.
4. Add `evals/discovery-cases.md` with concrete activation and navigation expectations.
5. Update `readme.md` with a brief map of the kit and the skill package.
6. Validate the structure and perform the available discovery checks described above.

Detailed documentation catalogs, runtime scripts, schemas, authentication, Hub and Repository connections, AI Dev Kit integration mechanics, provider manifests, installation, and publication remain subsequent work. `kit-info.md` remains the product reference.

The completed foundation should make two things clear to an agent with minimal reading: **this is the skill to use for interoperability and the interop.io ecosystem, and this is the specific place to continue for the current task.**
