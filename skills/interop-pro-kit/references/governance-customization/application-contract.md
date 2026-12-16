# Apply the organization's application contract

Use this workflow for app and platform design, customization, diagnosis and validation. Start with the business outcome, participants, target environment and project evidence. Retrieve decisions the organization has already made instead of asking the user to select an API.

## Establish the expected behavior

After [verifying access](repository.md#authenticate-and-verify), use [tags](repository.md#navigate-by-tag) to focus initial reading when a topic is clear. Then [establish contract coverage](repository.md#establish-contract-coverage) for the workflow, including dependencies outside the tag matches.

Translate current records into decisions.

| Question | Evidence to inspect |
| --- | --- |
| What identifies the data? | Exact type, schema, required fields, identifiers, examples and business descriptions. A familiar name cannot establish a standard's exact shape. |
| How does it travel? | Sharing entries, payload location, exchange mechanism, participants, triggers, companion data and expected responses. |
| Which behavior or customization applies? | Relevant clauses and exceptions across global and scoped rules. Existing code shows what the app does, which may differ from the approved contract. |

Apply the [departure policy](index.md#handle-departures-from-rules) before committing to a conflicting design or change. A guideline cannot relax a Mandatory rule or schema constraint. For incompatible requirements, identify the clauses, unaffected decisions and business choice needed.

Keep task-local evidence of the instance, exact type names, rule IDs, timestamps when available, designations and clauses used. Include the scope and user's reason for each Mandatory bypass. Keep this evidence out of shared records and the public skill.

## Implement and validate

Use the [relevant product and experience sources](index.md#bring-in-other-sources-when-needed) for implementation and runtime checks. Surface unsupported mechanisms. Missing governance leaves the affected decision open. Name the gap and continue independent work without inventing defaults or changing shared policy to fit one app. Route requested policy changes to [administration](administration.md).

Check the same definitions used for implementation. Refresh records after relevant repository changes and identify drift before claiming current compliance. An audit can report an existing violation without asking for a bypass. Distinguish Mandatory violations, explained bypasses, guideline departures and incomplete checks.

Cite the evidence for each finding. Schema checks and static review support structural findings. Delivery, subscription, invocation and interaction claims need runtime observations. State what remains unverified.
