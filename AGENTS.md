# Maintaining the Interop Pro Kit

Use [kit-info.md](kit-info.md) as the product reference when changing scope or responsibilities. The public skill is [skills/interop-pro-kit/SKILL.md](skills/interop-pro-kit/SKILL.md). Keep its package self-contained; consuming agents must not depend on repository proposals or authoring documents.

## Preserve progressive discovery

- Keep activation conditions in the skill description. Cover product names, application interoperability, FDC3, questions, implementation work, and relevant conversation/project context.
- Keep the entry point focused on shared principles and routing. Aim for roughly 350–500 body words and 300–500 words per module guide; these are editorial targets, not quotas.
- Link resources where their guidance becomes relevant and explain when to read them. Follow the normal path: entry point → module → specific resource. Do not require reading every module or linked file.
- Give each piece of guidance one maintained home. Use conditional cross-module links for dependencies.
- Split growing material by independently useful tasks. Keep capability tables local and searchable; avoid both giant catalogs and fragmented files that always need to be read together.
- Add scripts, assets, and further indexes only when a concrete capability needs them. Link only existing resources and verify external commands and sources before presenting them as usable.

## Preserve index-driven documentation discovery

- Maintain only the nine approved documentation entry points: four io.Connect product/JavaScript-reference indexes, one product index each for io.Manager, io.Insights, io.Bridge, and Application Adapters, and the io.Intelligence index. Store each once in its product guide or AI Integration module; keep the shared retrieval procedure in `references/documentation.md`. Discover additional reference indexes from fetched documentation without adding their URLs to the package.
- Kit-owned template guidance, catalog, and materializer are authoritative for offered presets, intended use, selection, ownership, and delivery. These facts and source-only materialization do not require documentation access. Preserve this exception without using it to establish product APIs, compatibility, configuration contracts, or runtime behavior; those still require fresh documentation. Keep selection policy in scaffolding, exact source identity in the catalog, and delivered-file details in the selected pinned source.
- The AI template catalog may retain its verified Git repository and pinned source tags as execution provenance; this is not permission to maintain documentation page URLs. Keep template source external and evaluate the materializer separately from product runtime behavior.
- Prepare agents with product distinctions and task-oriented search vocabulary. Discover current titles, sections, namespaces, versions, and page destinations from the live indexes and selected Markdown documents.
- Preserve mandatory fresh documentation for every product answer, decision, and action, including simple questions. Training data, prior conversation, cached copies, and the skill's orientation cannot substitute for current retrieval. Evaluate both requests and answer grounding; an unread citation or index-only lookup is insufficient. Unavailable evidence must yield a specific gap, not an answer from memory.
- Do not add page-specific documentation URLs, URL/anchor construction patterns, copied index inventories, schemas, API examples, or maintained compatibility/status tables to the installable package, including examples and supporting resources. Official documentation owns product behavior.
- Preserve Markdown-only, task-specific retrieval: no HTML documentation or site search, web search for these docs, recursive crawl, or persistent URL catalog. A failed destination calls for one index refresh and a bounded lookup, not guessed paths or another platform's API.
- Evaluate adaptation to renamed/moved documentation with isolated fixtures outside the package. Ordinary page moves should require no skill edit; change guidance when product distinctions or observed discovery behavior require it.

## Preserve meaning and evidence

Apply organization definitions before interoperability decisions and during validation. Keep product support, production experience, and organization conventions distinct. Label planned capabilities and unavailable connections honestly.

When changing discovery or routing, review the affected cases in [evals/discovery-cases.md](evals/discovery-cases.md), check metadata and relative links, and report checks actually run. Separate static navigation review from observed host activation. Keep evaluation artifacts outside the installable skill package.
