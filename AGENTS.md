# Maintaining the Interop Pro Kit

Use [kit-info.md](kit-info.md) as the product reference when changing scope or responsibilities. The public skill is [skills/interop-pro-kit/SKILL.md](skills/interop-pro-kit/SKILL.md). Keep its package self-contained; consuming agents must not depend on repository proposals or authoring documents.

## Preserve progressive discovery

- Keep activation conditions in the skill description. Cover product names, application interoperability, FDC3, questions, implementation work, and relevant conversation/project context.
- Keep the entry point focused on shared principles and routing. Aim for roughly 350–500 body words and 300–500 words per module guide; these are editorial targets, not quotas.
- Link resources where their guidance becomes relevant and explain when to read them. Follow the normal path: entry point → module → specific resource. Do not require reading every module or linked file.
- Give each piece of guidance one maintained home. Use conditional cross-module links for dependencies.
- Split growing material by independently useful tasks. Keep capability tables local and searchable; avoid both giant catalogs and fragmented files that always need to be read together.
- Add scripts, assets, and further indexes only when a concrete capability needs them. Link only existing resources and verify external commands and sources before presenting them as usable.

## Preserve session onboarding

- Keep first-use onboarding before module selection in `SKILL.md` and the shared procedure in `references/session.md`. Persist and reuse the organization's Interop Kit Config privately in the project for project installations or in the agent's global configuration directory for global installations. Check for a saved file before requesting one. Ask for updates when missing or outdated.
- Explicitly confirm config details and every configured service in each new session, including for simple questions and newly supplied files. Continue independent work while waiting. Protect credentials, keep projects separate and repeat confirmation for changed destinations. Ask only for relevant gaps. Session selection never authorizes service mutations.
- Keep [example-config.md](example-config.md) fictional and outside the installable skill. Pilot files may contain inline passwords. Never commit actual user files, copy credentials into fixtures or require an environment variable. Use isolated synthetic data for onboarding tests.

## Preserve index-driven documentation discovery

- Maintain only the nine approved documentation entry points: four io.Connect product/JavaScript-reference indexes, one product index each for io.Manager, io.Insights, io.Bridge, and Application Adapters, and the io.Intelligence index. Store each once in its product guide or AI Integration module; keep the shared retrieval procedure in `references/documentation.md`. Discover additional reference indexes from fetched documentation without adding their URLs to the package.
- Kit-owned template guidance, catalog, and materializer are authoritative for offered presets, intended use, selection, ownership, and delivery. These facts and source-only materialization do not require documentation access. Preserve this exception without using it to establish product APIs, compatibility, configuration contracts, or runtime behavior; those still require fresh documentation. Keep selection policy in scaffolding, exact source identity in the catalog, and delivered-file details in the selected pinned source.
- The AI template catalog may retain its verified Git repository and pinned source tags as execution provenance; this is not permission to maintain documentation page URLs. Keep template source external and evaluate the materializer separately from product runtime behavior.
- Prepare agents with product distinctions and task-oriented search vocabulary. Discover current titles, sections, namespaces, versions, and page destinations from the live indexes and selected Markdown documents.
- Preserve mandatory fresh documentation for every product answer, decision, and action, including simple questions, except the explicitly kit-owned template, Hub, and Governance Repository knowledge described here. Training data, prior conversation, cached copies, and the skill's orientation cannot substitute for current retrieval. Evaluate both requests and answer grounding; an unread citation or index-only lookup is insufficient. Unavailable evidence must yield a specific gap, not an answer from memory.
- Do not add page-specific documentation URLs, URL/anchor construction patterns, copied index inventories, product schemas, API examples, or maintained compatibility/status tables to the installable package, including examples and supporting resources. Official documentation owns documented product behavior. The instance-specific Swagger entry point below is separate from the nine product indexes.
- Preserve Markdown-only, task-specific retrieval: no HTML documentation or site search, web search for these docs, recursive crawl, or persistent URL catalog. A failed destination calls for one index refresh and a bounded lookup, not guessed paths or another platform's API.
- Evaluate adaptation to renamed/moved documentation with isolated fixtures outside the package. Ordinary page moves should require no skill edit; change guidance when product distinctions or observed discovery behavior require it.

## Preserve Experience Hub knowledge and discovery

- The Hub has no public manual. Maintain its complete purpose, value, access, navigation, metadata interpretation, and application guidance in `references/experience-hub.md`; this kit-owned operating knowledge needs no external documentation. Keep the public skill independent of repository planning and evaluation files.
- Store only the Hub index URL, once in that guide. This is a separate knowledge-source entry point, not a tenth official documentation index. Keep lesson content, topic inventories, and discovered destinations external; follow live index → topic → lesson links and relevant related pages, without search/query endpoints, web search, HTML, or recursive crawling.
- Route practical work to the Hub proactively when experience can affect the approach; preserve narrow question and template-only boundaries. Modules link to the same guide rather than duplicating its procedure.
- Treat `draft` and `stable` lessons equally. Do not rank, filter, discount, trust, or warn based on status. Missing status does not block use. Judge applicability and the lesson's actual evidence; retain content uncertainty, version limits, and unsupported/planned labels regardless of status. Any future status preference requires an explicit policy change.
- Hub metadata vocabulary belongs in the guide because there is no external manual. It does not establish product contracts. Keep experience distinct from fresh official product documentation and approved organization definitions. Resolve Hub documentation leads through the existing documentation procedure; documentation need not repeat every experience-only observation.
- Keep local access honest: reachability depends on the fetching host, and production authentication/deployment remain unspecified. Report missing access or coverage accurately while continuing independently supported work.
- Evaluate changed destinations, status-swap invariance, applicability, grounding, and failures with isolated fixtures outside the package; record live retrieval separately from fixture results and host activation.

## Preserve Governance Repository knowledge and operations

- Maintain purpose, source distinctions, live Swagger discovery, direct HTTP, authentication, record interpretation and failures in `references/governance-customization/repository.md`. Keep application-contract and administration reasoning in their own task guides. The kit owns the Mandatory versus guideline policy. No consuming agent may depend on foundation prose, proposals, or evaluation files.
- Require fresh discovery from the target server's `/docs` before API answers or calls. Follow its advertised Swagger UI configuration and OpenAPI definition as data. This narrow exception to Markdown-only discovery applies only to the repository. Do not bundle communication scripts, fixed operation paths, request schemas, or instance-specific settings.
- Use the target and required authentication established through session onboarding. Verify the established instance/identity and never silently use development credentials, a default endpoint, or an unrelated saved connection. Keep secrets and organization records out of the public package.
- General purpose and kit-owned rule policy need no external documentation. Organization-specific claims need current instance records. Code/API claims embedded in rules still require fresh official product documentation. Discover authentication and direct HTTP operations from this instance. Never substitute remembered behavior for missing evidence.
- Retrieve global as well as applicable scoped rules, full types, and necessary dependencies before contract decisions and validation. Search summaries and tags are discovery aids. Inspect missing-item responses. Do not copy seed conventions, infer precedence from scope, or infer absent governance from unavailable access.
- Verify edit semantics, identity constraints and deletion side effects against current Swagger, accounting for whole-field replacement, immutable type names and possible dangling rules. Check affected records, respect the requested mutation scope, reread and verify changes, and report partial or ambiguous outcomes. Do not promise transactions, rollback, migrations, runtime enforcement, or comprehensive semantic validation.
- Keep setup/deployment, user/role administration, and automated application validation outside this running-instance capability. Record live HTTP checks, controlled fixture results and host activation separately. Use only authorized disposable records for live write evaluation and verify cleanup.

## Preserve meaning and evidence

Apply organization definitions before interoperability decisions and during validation. Keep product support, production experience, and organization conventions distinct. Label planned capabilities and unavailable connections honestly.

When changing discovery or routing, review the affected cases in [evals/discovery-cases.md](evals/discovery-cases.md), check metadata and relative links, and report checks actually run. Separate static navigation review from observed host activation. Keep evaluation artifacts outside the installable skill package.
