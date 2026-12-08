# Maintaining the Interop Pro Kit

Use [kit-info.md](kit-info.md) as the product reference when changing scope or responsibilities. The public skill is [skills/interop-pro-kit/SKILL.md](skills/interop-pro-kit/SKILL.md). Keep its package self-contained; consuming agents must not depend on repository proposals or authoring documents.

## Preserve progressive discovery

- Keep activation conditions in the skill description. Cover product names, application interoperability, FDC3, questions, implementation work, and relevant conversation/project context.
- Keep the entry point focused on shared principles and routing. Aim for roughly 350–500 body words and 300–500 words per module guide; these are editorial targets, not quotas.
- Link resources where their guidance becomes relevant and explain when to read them. Follow the normal path: entry point → module → specific resource. Do not require reading every module or linked file.
- Give each piece of guidance one maintained home. Use conditional cross-module links for dependencies.
- Split growing material by independently useful tasks. Keep capability tables local and searchable; avoid both giant catalogs and fragmented files that always need to be read together.
- Add scripts, assets, and further indexes only when a concrete capability needs them. Link only existing resources and verify external commands and sources before presenting them as usable.

## Preserve meaning and evidence

Apply organization definitions before interoperability decisions and during validation. Keep product support, production experience, and organization conventions distinct. Label planned capabilities and unavailable connections honestly.

When changing discovery or routing, review the affected cases in [evals/discovery-cases.md](evals/discovery-cases.md), check metadata and relative links, and report checks actually run. Separate static navigation review from observed host activation. Keep evaluation artifacts outside the installable skill package.
