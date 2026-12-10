# Apply the organization's application contract

Use this workflow before choosing or changing shared schemas, exchange patterns, context selection, exposed actions, or organization customization. It also applies when diagnosing or validating an existing application. An app's current implementation is evidence of behavior, not proof of the approved contract.

## Retrieve the requirements

Establish the business workflow, participants, target environment, and relevant project context. When instance access is needed, follow the [repository guide](repository.md) for user-supplied connection details, identity verification, scripts, and record interpretation. A nontechnical user need not choose an API that their organization has already chosen; ask only about missing business intent or target/access information.

Read global rules and discover relevant types through business vocabulary, descriptions, and aliases. Retrieve the selected full definitions and their scoped rules; the guide explains why `get --rules` alone is incomplete. If search is inconclusive, broaden the vocabulary or inspect type summaries. An empty category list is not an empty repository. Category filters must not hide global or uncategorized obligations.

Follow concrete dependencies in rule bodies, schemas, descriptions, and sharing entries: companion data, matching identifiers, related types, or action requirements. Fetch the necessary definitions and applicable rules until the workflow's contract is supported. Avoid loading the entire corpus for a narrow app task. Resolve references through established sources; a reference is not permission to fetch arbitrary external destinations.

## Turn records into decisions

Establish the relevant data meaning, required identifiers and fields, payload location, exchange mechanism, participants, triggers, expected responses, and customization constraints where specified. Read the schema itself, including examples and qualifications. A familiar standard-looking name does not establish the public standard's exact shape, and a field description may carry business meaning beyond structural validation.

Combine global and scoped rules with the type's sharing metadata. Interpret explicit conditions and exceptions; do not invent precedence based on scope, order, or recency. Distinguish a requirement from your interpretation and from an unresolved conflict. If records prescribe different behavior, identify the conflicting clauses and the business decision needed rather than asking the user to select among APIs without context.

Retain a task-local requirement summary with source instance, exact type names and rule IDs, relevant timestamps, and the requirements actually used. This is working evidence, not a persistent contract cache or an import into the public skill. Audit fields establish neither formal approval nor semantic versioning.

## Implement with the other sources

Use [Engineering](../engineering/index.md) to retrieve fresh official documentation for product mechanisms and implement the selected contract. Use [AI Integration](../ai-integration/index.md) when data, context, or actions enter an AI experience. A rule's API spelling or embedded code does not establish support or bypass documentation retrieval.

Consult the [Experience Hub](../experience-hub.md) when practical experience can change the approach or checks. Keep its lessons distinct from the organization's requirements and current product support. If an organization rule requires an unsupported mechanism, surface that incompatibility; do not silently replace the rule or present an unsupported implementation as compliant.

## Validate and handle gaps

Check against the same definitions used for implementation. For each relevant requirement, report the evidence and result: schema/payload checks, static implementation review, runtime observations, or an incomplete check. Context delivery, subscriptions, invocation, and interactions need corresponding runtime evidence. Generated code alone does not demonstrate conformance in the environment.

Refresh definitions on resumed work, changed environment, or relevant repository updates. Identify drift between the implementation's reference contract and the current one before claiming current compliance. Broader customization requirements can appear in rules, but a general configuration-artifact store is not established.

If access or a definition is missing, continue independent UI/business work where possible and name the blocked contract decision. Do not treat unavailability as no governance, fill the gap with generic defaults, or change shared rules to accommodate one app. If the user wants a new strategy or a contract change, use [administration](administration.md), label proposals clearly, and distinguish proposing from persisting them.
