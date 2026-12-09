# Step 2 — Building the foundational knowledge

**Status: completed on 9 December 2026.** This record replaces the original io.Connect-only proposal with the agreed approach and the work completed across Step 2. io.Connect was implemented on 8 December; the remaining products and AI Integration followed on 9 December.

This is a repository planning and completion record. The installable [Interop Pro Kit](../skills/interop-pro-kit/SKILL.md) is self-contained and does not depend on this proposal, research artifacts, evaluation records, or the deprecated foundation skill. Product responsibilities remain defined in [kit-info.md](../kit-info.md).

## Agreed approach

Official documentation remains the primary and only source of truth for supported product behavior. The skill prepares agents to recognize the relevant concepts, configuration owners, technologies, and information needs, then retrieve the authoritative material. It does not replace the documentation with bundled API contracts, schemas, examples, compatibility tables, or summaries sufficient to answer product questions independently.

The original proposal to maintain specific page destinations was replaced with **stable documentation indexes and task-specific discovery**. Current indexes supply current page URLs; ordinary page moves require no skill update. The former `temps/step-2-source-audit.json` and `temps/step-2-source-map.md` were removed and remain absent.

A subsequent requirement made fresh documentation mandatory for **every product answer, decision, and action**, including simple questions, follow-ups, and resumed work. Training data, stale knowledge, prior answers, cached documents, and the skill's orientation cannot substitute for freshly retrieved evidence. Fetching only an index or adding an unread citation does not satisfy this requirement.

Organization definitions guide interoperability decisions and validation. Production experience and observations from installed code retain their separate evidentiary roles; neither establishes a supported product contract in place of official documentation.

The subsequent template review clarified a narrow source boundary: the kit's scaffolding guide, catalog, and materializer are authoritative for offered presets, intended use, selection, ownership, and delivery. Agents can explain, recommend, or materialize an unchanged preset without documentation access. The selected pinned source establishes delivered-file details; product APIs, compatibility, configuration contracts, and runtime behavior still require fresh official documentation. Mixed requests complete the kit-owned portion independently. See [template-authority evaluations](../evals/template-authority.md).

## Completed product coverage

| Maintained guide | Preparation supplied to the agent |
| --- | --- |
| [io.Connect Browser](../skills/interop-pro-kit/references/engineering/io-connect/browser.md) | Main app/Browser Platform versus Browser Client, platform and application configuration ownership, Home App, Workspaces, interoperability concepts, delivery and diagnostics; product guidance versus JavaScript reference selection. |
| [io.Connect Desktop](../skills/interop-pro-kit/references/engineering/io-connect/desktop.md) | Installed platform, Gateway, app definitions and instances, native and web client integration, seed-project construction and delivery; language, API-generation, and runtime boundaries. |
| [io.Manager](../skills/interop-pro-kit/references/engineering/manager.md) | Server, administration, stores, deployment, and platform/client interactions; route by the capability's owner rather than assuming the host platform owns its API contract. |
| [io.Insights](../skills/interop-pro-kit/references/engineering/insights.md) | Signal publication, collection and processing, configuration ownership, platform/language applicability, and current versus legacy APIs. |
| [io.Bridge](../skills/interop-pro-kit/references/engineering/bridge.md) | Service configuration versus platform connection configuration, connectivity, visibility, and troubleshooting across environments. |
| [Application Adapters](../skills/interop-pro-kit/references/engineering/adapters.md) | Adapter family, vendor environment, generation, connection ownership, prerequisites, and embedded or separately advertised API references. |
| [AI Integration](../skills/interop-pro-kit/references/ai-integration/index.md) | Transferred io.Intelligence capabilities, package and topology selection, implementation and diagnostic workflows, tutorial guidance, and verified template materialization. |

These guides provide search vocabulary and questions to resolve through documentation. Their terminology is not a fixed inventory of headings or a guarantee of feature parity across platforms, libraries, languages, or versions.

## The nine maintained documentation entry points

Each URL occurs once in its owning guide or AI module within the installable package.

| Scope | Stable entry point | Role |
| --- | --- | --- |
| io.Connect Browser | [Product index](https://docs.interop.io/browser/llms.txt) | Concepts, setup, configuration, integration, operation, and release guidance. |
| io.Connect Browser | [JavaScript reference index](https://docs.interop.io/browser/reference/javascript/llms.txt) | Exact contracts for the indexed JavaScript/TypeScript libraries and types. |
| io.Connect Desktop | [Product index](https://docs.interop.io/desktop/llms.txt) | Platform and language-specific integration, configuration, delivery, and operation. |
| io.Connect Desktop | [JavaScript reference index](https://docs.interop.io/desktop/reference/javascript/llms.txt) | JavaScript API contracts and generations; not a substitute for native SDK guidance. |
| io.Manager | [Product index](https://docs.interop.io/manager/llms.txt) | Manager guides and their applicable API/configuration references. |
| io.Insights | [Product index](https://docs.interop.io/insights/llms.txt) | Signal, pipeline, platform, language, and API guidance. |
| io.Bridge | [Product index](https://docs.interop.io/bridge/llms.txt) | Service, platform connection, visibility, and operational guidance. |
| Application Adapters | [Product index](https://docs.interop.io/adapters/llms.txt) | Adapter-specific guides and advertised reference destinations. |
| io.Intelligence | [AI documentation index](https://docs-ai.interop.io/llms.txt) | AI concepts, integrations, API references, templates, and tutorials. |

Indexes are directories, not complete manuals. Additional reference indexes and documentation destinations are discovered from freshly retrieved sources, never constructed or added to a persistent page catalog. The template catalog's verified Git source is execution provenance, separate from these documentation entry points.

## Implemented discovery workflow and package structure

The public entry point retains shared principles and activation/routing for product questions, interoperability, FDC3, implementation work, and relevant project or conversation context. It now includes the transferred AI capabilities. Agents load the relevant module and task resource instead of reading every guide.

The shared [documentation retrieval procedure](../skills/interop-pro-kit/references/documentation.md) has one maintained home used by both [Engineering](../skills/interop-pro-kit/references/engineering/index.md) and AI Integration:

1. Establish the product, capability owner, technology, deployed versions, and next information need. Select the product index for concepts/setup or an applicable reference index for an exact API/type question.
2. Freshly fetch that index. Interpret headings, descriptions, namespaces, and library scope; use task vocabulary rather than fixed titles or entry order.
3. Copy the exact destination advertised by the index or a Markdown document reached through it. Read the supporting content before relying on it, checking prerequisites and applicability to the actual environment.
4. Fetch only the guides, reference entries, or linked types needed to resolve the question. Ground answers and changes in their content and cite the exact Markdown sources read. Reuse reads only while completing the current request with unchanged context.
5. Fetch plain-text indexes and Markdown only. Do not fetch HTML documentation, use site/web search, crawl recursively, consume full-site aggregates, or construct paths and anchors.
6. If a page fails, including an internal reader error, refresh its index once and make one bounded retry using the current entry. If evidence remains unavailable, report the specific gap and withhold unsupported claims or changes while continuing independent work.

Engineering owns the six product guides. AI Integration owns its focused workflows and template capability. Governance & Customization remains conditionally linked when organization contracts affect the work. Authoring rules, the repository README, and discovery cases were updated to reflect the completed scope; evaluations remain outside the installable package.

## io.Intelligence transfer

The complete `foundations/io-intelligence` skill was reviewed and retained as deprecated migration input. Its capabilities now have maintained homes inside the Pro Kit, with its old documentation index and API URL map replaced by the single stable AI index and the shared retrieval procedure.

The transfer includes:

- Packaged and editable React/Angular io.Assist, custom AI Web interfaces, source ownership, initialization, and frontend diagnostics.
- Existing backend adaptation, Mastra, Agent Protocol, streaming, history, persistence, and conformance diagnostics.
- MCP Core/Web/HTTP, discovery and invocation, Working Context, Code Mode, MCP Apps, Workspace Widget, sandbox proxy, sampling, and elicitation.
- The io.Assist Anywhere tutorial companion, preserving the user's framework, progress, topology, and ownership choices.
- Official template selection, a bundled deterministic materializer, provenance, and safe handling of absent or empty targets. Editable sources remain customer-owned; the skill does not promise automatic upgrades of those forks.

See the [capability transfer record](../evals/ai-integration.md) for the mapping from foundation resources to the new workflows.

The [template catalog](../skills/interop-pro-kit/references/ai-integration/template-catalog.json) now pins all six presets to **V1.1.0**: vanilla AI Web, packaged and editable io.Assist for React and Angular, and the MCP Apps sandbox proxy. The release and all six source directories were verified, resolving the previously missing proxy directory. The proxy is infrastructure alongside an application, with no assistant-backend startup requirement of its own.

The [materializer](../skills/interop-pro-kit/scripts/materialize-template.mjs) retrieves the selected official source and records provenance. Successful materialization does not imply dependency installation, a successful build, backend connectivity, application registration, launch, or working interoperability.

## Verification completed

The following records contain the cases, observed results, refinements, and limitations. These are checks performed during implementation, not new runs performed for this completion update.

| Record | Work recorded |
| --- | --- |
| [io.Connect navigation](../evals/io-connect-navigation.md) | Static package checks; product/reference selection; Browser/Main app and Desktop/native boundaries; API-generation preservation; renamed/moved entries and broken-page recovery. |
| [Fresh-documentation grounding](../evals/documentation-grounding.md) | Questions, changed values, stale context, unavailable or partial evidence, and generated-code grounding. Evaluates retrieved content and answers, not citations alone. |
| [Services and adapters](../evals/services-adapters-navigation.md) | Review of four indexes and 103 indexed Markdown guides; 15 cases, three targeted repeats, and a Browser regression. Covers ownership, language/generation boundaries, dynamically discovered references, failure handling, and negative activation. |
| [AI Integration](../evals/ai-integration.md) | Review of the foundation and AI index with 78 indexed Markdown pages; 16 scenarios, three targeted repeats, and two old-skill baselines (21 CLI runs). Ten materializer checks passed, covering all six presets and failure/target-preservation cases. |
| [Discovery cases](../evals/discovery-cases.md) | Updated routing, activation, evidence, and negative-selection cases across the completed scope. Static review and observed host behavior are distinguished. |

Final implementation checks passed for skill metadata validation, Node syntax, local links, reachability and self-containment, the documentation URL allowlist, Markdown fences, whitespace, and `git diff --check`. All 24 package files were reachable: 22 Markdown resources, one template catalog, and one materializer. The nine approved documentation URLs occurred once each; the sole other external URL was the verified template Git source.

Evaluations exposed routing, stopping, citation, failure-recovery, and template-source selection issues that were refined and checked with targeted repeats. The records retain those initial failures rather than presenting every first run as successful.

## Completion and evidence boundaries

Step 2 is complete: all requested product families and AI capabilities are covered; stable-index discovery and mandatory fresh grounding are implemented; the old page map/audit are removed; the foundation's template capability is transferred and verified against V1.1.0; and evaluation cases and results are recorded outside the self-contained package.

Successful authoring-environment retrieval is separate from successful live retrieval by an evaluated host. Live access remained limited in isolated host runs: the AI index was reachable, but supporting pages failed. Snapshot and synthetic transports demonstrated navigation and evidence use, including changed destinations and values, without proving live production freshness or universal reliability. Host activation was observed for selected cases, not every host or activation phrase. All diagnostic branches and genuine multi-turn freshness were not exhaustively exercised.

No product builds, backend connectivity, sandbox operation, or live interoperability were established by these checks. Platform discovery/registration/launch automation, Experience Hub and Governance Repository connections, permanent host installation, and publication remain separate work. There is no outstanding Step 2 implementation approval; future maintenance should respond to changed stable entry points, product distinctions, or observed discovery failures without accumulating page-specific exceptions.
