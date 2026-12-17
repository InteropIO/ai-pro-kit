# Administer rules, tags and types

For general advice, use the relevant section below. For organization-specific work, [verify access](repository.md#authenticate-and-verify) and inspect current targets and affected records before drafting. For policy or dependency questions, [establish contract coverage](repository.md#establish-contract-coverage) at the requested scope.

## Review a proposal or answer a question

Establish the intended outcome. Cite exact type names, rule IDs or titles, [saved designations](repository.md#rules), relevant clauses and limits of coverage. Avoid invented UI links. When the organization has no established strategy, label suggestions as proposals until adopted. Missing access cannot establish that no strategy exists.

- **Types.** Search names, descriptions and aliases before proposing a new concept. Check identifiers, units, schema constraints, optionality, nullability, enumerations, examples and related definitions.
- **Rules.** Specify actors, triggers, data, exchange behavior, scope, conditions and exceptions. Compare global and scoped clauses with schemas and sharing entries. Distinguish incompatible obligations from differences in workflow.
- **Impact.** Identify affected producers and consumers from available evidence. Highlight breaking changes such as new requirements, narrower values or moved payloads. Server acceptance cannot establish business coherence, exhaustive dependency coverage or runtime conformance.

For product claims or practical design choices, consult the [relevant sources](index.md#bring-in-other-sources-when-needed). Missing product evidence need not block an independent wording correction. For application checks, use [the application contract](application-contract.md).

## Recommend a designation

Explain the [consequences of a departure](index.md#handle-departures-from-rules) across affected workflows. Recommend **Mandatory** when every departure warrants stopping for an explanation, such as an identifier change that could make apps act on different items. Describe what the rule protects and any legitimate exceptions. Recommend a **guideline** for a useful preference with acceptable alternatives, such as display order.

Propose separate rules for mixed obligations and preferences. State the intended designation on creation. If unclear, recommend one and ask which to save. Preserve existing status unless the user authorizes changing it.

## Categorize and manage rule tags

When drafting or reviewing rules, use the [current tag vocabulary](repository.md#navigate-by-tag) to suggest a few labels and explain which searches they help. Reuse tags with matching descriptions and usage. Flag synonyms and spelling variants. For recurring gaps, propose a distinct name and a description of when to apply it.

Check whether a tag or designation change would introduce or remove a [platform definition](repository.md#identify-platform-definitions). Explain that effect before editing. Avoid suggesting extra labels for these rules.

| Request | What to check |
| --- | --- |
| Create a tag or save a tagged rule | Check prerequisites. If the tag must exist first, create it only when authorized and verify it before assignment. On a name collision, reread and compare meanings. |
| Add or remove labels on one rule | For whole-list replacement, append only missing names or remove only requested ones, preserving the others in order. Skip unchanged writes. Clear all only when requested. Leave shared tags intact. |
| Rename, merge or delete a shared tag | Inventory affected rules across scopes. Explain detachment and audit effects. If direct rename is unavailable, propose reassignment, verify each change and retire the original only within explicit scope. |

Include the tag inventory, saved memberships and expected filter results in verification. Report partial outcomes such as a tag created but never attached.

## Handle identity and dependency changes

Check documented identity constraints and deletion effects. If type names are immutable, plan a migration. Prepare a valid new record, identify references to the original, agree on consumer updates and plan retirement separately. Never silently delete and recreate a type.

Deleting a type can leave dangling scoped rules. Inspect scope, prose, schema dependencies, sharing relationships and known consumers. A rule deletion can also remove a constraint applications depend on. Include only authorized reference updates.

## Authorize the change

Advice or a proposal grants no write permission. An explicit, sufficiently scoped edit request authorizes that edit without a second generic confirmation. Explain intended effects, including affected records and operation order for bulk or dependent changes. Resolve unclear meaning, authority, destructive scope or breaking consequences with a specific question before the affected mutation.

For authorized changes, follow [write and verification steps](repository.md#write-and-verify) plus the relevant checks above.
