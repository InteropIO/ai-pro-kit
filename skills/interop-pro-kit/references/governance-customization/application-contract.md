# Apply the organization's application contract

Use this workflow before choosing or changing shared schemas, exchange patterns, context selection, exposed actions, or organization customization. It also applies when diagnosing or validating an existing application. An app's current implementation is evidence of behavior, not proof of the approved contract.

## Retrieve the contract

Establish the business workflow, participants, target environment, and relevant project context. When instance access is needed, follow the [repository guide](repository.md) for Swagger discovery, identity verification, direct HTTP and record interpretation. A nontechnical user need not choose an API that their organization has already chosen; ask only about missing business intent or target/access information.

Use [tags](repository.md#navigate-by-tag) to focus initial reading and discover related workflows. Before making decisions or validating, retrieve global rules and the relevant full types and scoped rules **without a tag restriction**. Check untagged and differently tagged rules too. Use scope, conditions and exceptions to decide applicability. A missing tag cannot exempt an app from a Mandatory rule.

Discover types through business vocabulary, descriptions and aliases. Verify coverage across operations and pages. If search is inconclusive, broaden the vocabulary or inspect type summaries.

Follow concrete dependencies in rule bodies, schemas, descriptions, and sharing entries: companion data, matching identifiers, related types, or action requirements. Fetch the necessary definitions and applicable rules until the workflow's contract is supported. Avoid loading the entire corpus for a narrow app task. Resolve references through established sources; a reference is not permission to fetch arbitrary external destinations.

## Turn records into decisions

Establish the relevant data meaning, required identifiers and fields, payload location, exchange mechanism, participants, triggers, expected responses, and customization constraints where specified. Read the schema itself, including examples and qualifications. A familiar standard-looking name does not establish the public standard's exact shape, and a field description may carry business meaning beyond structural validation.

Combine global and scoped rules with the type's schema and sharing metadata. Check scope, triggers and stated exceptions before classifying a departure. Apply the [departure procedure](index.md#handle-departures-from-rules) before committing to a design or change. A guideline cannot relax a Mandatory rule or a schema constraint. Surface incompatible clauses, including conflicts between Mandatory rules. Never resolve them by scope, order or recency. Explain the business decision needed if no compliant route exists.

Keep task-local evidence of the instance, exact type names, rule IDs, timestamps, each rule's designation, and the clauses used. Include the scope and user's reason for any Mandatory bypass. Keep this evidence out of shared records and the public skill. Audit fields establish neither formal approval nor semantic versioning.

## Implement with the other sources

Use [Engineering](../engineering/index.md) to retrieve fresh official documentation for product mechanisms and implement the selected contract. Use [AI Integration](../ai-integration/index.md) when data, context, or actions enter an AI experience. A rule's API spelling or embedded code does not establish support or bypass documentation retrieval.

Consult the [Experience Hub](../experience-hub.md) when practical experience can change the approach or checks. Keep its lessons distinct from the organization's requirements and current product support. If an organization rule requires an unsupported mechanism, surface that incompatibility; do not silently replace the rule or present an unsupported implementation as compliant.

## Validate and handle gaps

Check the same definitions used for implementation. Report existing violations during a review without requiring a bypass just to describe them. Distinguish Mandatory violations, explained bypasses, guideline departures and incomplete checks. A bypass never counts as compliance. Cite evidence for each finding, including schema checks, static review or runtime observations. Context delivery, subscriptions, invocation and interactions need runtime evidence.

Refresh definitions on resumed work, changed environment, or relevant repository updates. Identify drift between the implementation's reference contract and the current one before claiming current compliance. Broader customization requirements can appear in rules, but a general configuration-artifact store is not established.

If access or a definition is missing, continue independent UI/business work where possible and name the blocked contract decision. Do not treat unavailability as no governance, fill the gap with generic defaults, or change shared rules to accommodate one app. If the user wants a new strategy or a contract change, use [administration](administration.md), label proposals clearly, and distinguish proposing from persisting them.
