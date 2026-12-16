# Administer rules and types

Start with the [repository guide](repository.md) for live Swagger discovery, identity checks and direct HTTP. Use this workflow to help owners express clear policies, assess their effects and verify authorized changes.

## Answer questions from current evidence

Retrieve records for the question's actual scope. Include global rules and relevant full types and scoped rules; follow dependencies in the bodies as well as structured scope. For a repository-wide consistency question, inspect the full rule set and the relevant full type definitions. Filtered results alone cannot support an exhaustive conclusion.

Explain findings using exact type names, rule IDs/titles, [saved designations](repository.md#rules), applicable clauses, and limitations. Do not invent UI permalinks. Separate genuine contradictions from different workflows or explicit conditions. Read missing-item responses and distinguish absent records, incomplete coverage, and unavailable access. Record metadata or a write-capable login does not prove formal approval or semantic consistency.

## Recommend a designation

When drafting or revising policy, explain [what happens when an app departs from a rule](index.md#handle-departures-from-rules). Base the recommendation on the consequence for affected applications and users.

- Recommend **Mandatory** when every departure warrants stopping for an explanation. For example, changing a shared identifier could make two apps act on different items. Spell out what the rule protects and any legitimate exceptions in the text.
- Recommend a **guideline** when consistent behavior helps but alternatives are acceptable, such as a preferred display order. Explain the tradeoff of warning without blocking.

If a rule mixes a hard constraint and a preference, propose separate rules so the flag applies precisely. Keep recommendations distinct from authorization. For new rules, state the intended designation before saving. If the choice is unclear, recommend one and ask which to save. For existing rules, preserve the designation unless the user authorizes changing it. Explain how promotion or demotion affects all covered workflows. A one-off bypass never authorizes weakening, deleting or narrowing a shared rule.

## Define a precise change

Understand the intended business outcome, retrieve the current target record, and inspect affected definitions before drafting. For new types, search existing names, descriptions, and aliases to avoid duplicate concepts. For new rules, compare global and related scoped policies. When defining a new strategy, present examples as proposals until the organization adopts them.

Review the relationships that matter to the change:

- Data meaning, identifiers, units, required fields, optionality, nullability, enumerations, examples, and related type definitions.
- Rule clarity: actors, triggers, data, agreed exchange behavior, scope, conditions, and exceptions.
- Contradictions among global rules, scoped rules, schemas, sharing entries, and cross-type requirements. Scope, record order, and recency do not automatically resolve conflicts.
- Impact on existing producers and consumers: new required fields, narrower values, moved payload locations, changed exchange conventions, removed definitions, or changed identities.

Use available repository and project evidence to identify affected consumers, without claiming an estate-wide dependency graph. Semantic review is reasoned assistance, not proof that no conflict exists. Server acceptance validates record constraints; it does not establish business coherence or runtime conformance.

For platform API or configuration claims, read [Engineering](../engineering/index.md) and fresh official documentation. Consult the [Hub](../experience-hub.md) when production lessons help assess the proposal. Missing product evidence blocks the dependent technical claim, not an independently supported wording correction or repository explanation.

Prepare the documented request body and explain the intended before/after behavior. Preserve unrelated fields. Check how the operation handles omitted and nested fields. Include complete values wherever it replaces them. Prefer the smallest edit that expresses the requested change; do not silently alter related policies merely to make it fit.

An explicit, sufficiently scoped edit request authorizes that edit. Do not impose a second generic confirmation for every routine authorized write. A request to explain or propose does not authorize saving repository records. If meaning, authority, destructive scope, or breaking consequences remain unresolved, present the concrete change and ask the specific question needed before the dependent mutation.

## Handle identity and dependency changes

Check identity constraints. If type names are immutable, treat a rename as a migration. To migrate, prepare a new identity, examine schemas/rules and known consumers referencing the old one, plan their updates, and agree when retirement is safe. Do not implement rename as an automatic delete-and-recreate shortcut. A new type requires its own valid creation record, not a response envelope or an old identity's audit fields.

Deleting a type can leave scoped rules naming a nonexistent type. Check rule scopes, prose references, schema dependencies, sharing relationships, and known consumers before deletion. Include authorized reference updates and verify the resulting state. Check documented side effects, including whether deleting a tag changes associated rules. Do not assume cascading cleanup, migration or recovery. Deleting a rule can also remove a constraint applications still depend on.

## Execute and verify

Check the user-established instance and identity, and reread the affected current records before writing. Reconcile any changes since preparation. Use documented concurrency controls when available. Explain operation order and intermediate effects without assuming locks, atomicity or rollback.

Follow the [documented write and verification procedure](repository.md#write-and-verify). Read back saved records and recheck affected relationships. For rule creates and edits, verify and report the resulting designation, including preservation on unrelated edits. After deletion, verify absence and remaining references. Inspect current state after an ambiguous response before considering a retry. Authentication or permission refusal does not authorize identity switching or access escalation.

Report what changed, the identities affected, the checks actually performed, and any remaining consumer migration or incomplete operation. Keep task-local exports private; do not claim they provide server revision history or guaranteed restoration. For application checks, use [the application-contract workflow](application-contract.md) and distinguish structural review from observed interoperability.
