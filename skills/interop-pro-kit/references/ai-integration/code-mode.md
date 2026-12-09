# Code Mode

Use for Code Mode explanation, setup, customization, upgrades, or diagnosis. Through the current AI index, retrieve its integration, configuration, API, and the owning host's Code Mode reference. Fetch exact tool contracts before writing adapters; do not use remembered defaults, versions, or asset paths.

## Resolve only relevant decisions

Inspect the existing model-facing host, tool catalog, dependencies, configuration, and deployment. For each unresolved choice that materially changes the work, explain viable options and a project-specific recommendation. Honor existing preferences and explicit delegation without repeated approval; silence is not delegation. A conceptual answer needs no configuration interview.

| Decision | Evidence and reasonable starting point |
| --- | --- |
| Host | Compare AI Web, MCP Core, and standalone integration against the actual model/tool owner. Reuse the closest supported owner and inspect provider negotiation; do not blindly enable or disable every layer. |
| WASM delivery | Verify host entry point, installed package asset, browser URL versus Node filesystem path, deployment base path, CSP, and offline needs. Prefer the existing static/build pipeline when suitable; discuss an exact-version CDN only when deployment permits it. |
| Tool filtering | Apply requested exclusions using actual tool identifiers and populated metadata. Preserve the authorized catalog when no new filter is requested. |
| Interception | Resolve requested authorization, approval, validation, or rewriting logic and trusted caller inputs before enabling the affected integration. Preserve existing controls; add no unrequested policy. |
| Limits/instructions | Retrieve current timeout, memory, and instruction behavior. Preserve explicit settings; leave optional settings unset unless the task needs a change. |

Do not silently drop a requested policy or fabricate identity/approval context. Continue independent work while resolving an essential missing input. Never expose backend secrets through browser configuration.

## Align packages and assets

Inspect installed packages, public exports, symlinks/junctions, and host/wrapper dependency ranges; glob misses do not prove absence. For installation or upgrade decisions, compare current registry metadata with those ranges and current documented requirements. If the newest Code Mode release is outside the installed host's range, check current host and io.Assist wrapper releases for a compatible coordinated set. Do not force unsupported overrides or copy example versions.

Verify the documented asset path against the installed package and deliver matching WASM repeatably. An environment variable must reach the actual factory; declaring it alone changes nothing. Read current provider-negotiation and session rules before treating multiple configurations as a conflict. Inspect the effective model-visible tools and which provider owns them.

## Verify the requested behavior

Check host-supplied policy fields in documentation and actual integration code; a declaration alone does not prove a field is populated. Sandbox isolation and tool filtering do not establish authorization. Preserve enforcement at the underlying action boundary.

Trace tool discovery/definition, registry refresh, execution results, caller context, approval timing, session lifetime, cancellation, and cleanup as relevant. For standalone hosts, retrieve their specific adapter and lifecycle contract. Exercise a meaningful multi-step outcome without insisting on a fixed tool transcript. Report package/asset alignment, applied decisions, observed behavior, and unverified checks.
