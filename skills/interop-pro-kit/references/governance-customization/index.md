# Governance & Customization

Help builders follow the organization's interoperability contract and owners maintain it. Compliance means conformance with the organization's definitions and conventions.

## Choose the task

| Need | Read next | Outcome |
| --- | --- | --- |
| Understand the Interop Governance Repository and its value beside documentation and the Hub | [Repository operating guide](repository.md) | Explain the product and source responsibilities without connecting. |
| Understand the API, connect, find, read, or export records | [Repository operating guide](repository.md) | Read the target server's live Swagger definition and call its HTTP endpoints directly. |
| Build, adapt, diagnose, or validate an application; choose organization schemas, exchange patterns, context, or exposed actions | [Apply the application contract](application-contract.md) | Retrieve current definitions before decisions and use them during validation. |
| Define a strategy, answer cross-record questions, recommend Mandatory status, or create, edit, or delete records | [Administration](administration.md) | Assess affected records and verify authorized writes. |
| Customize platform behavior or interfaces | [Apply the application contract](application-contract.md) | Establish relevant organization choices, then use Engineering for implementation. |

## Establish meaning before implementation

Derive applicable definitions from the business task, project context, and current records. Ask for the target URL and authentication when needed unless already supplied for this task. Avoid asking users to choose mechanisms their organization has defined.

Missing access leaves the contract unknown. Name blocked decisions and continue independent work. Label suggested conventions as proposals until adopted.

## Handle departures from rules

Check each applicable [rule and its saved designation](repository.md#rules), including conditions and exceptions. Follow both kinds by default.

- **Mandatory** — Stop before taking or recommending a conflicting action, even if the user seems unaware or asks to skip checks. Name the rule and explain in plain language what conflicts, why the organization requires it and what could go wrong. Say when the rationale is unknown. Offer a concrete compliant option or a bypass with the user's explanation. Wait for their choice. Follow the compliant option if chosen. Proceed with a bypass only when the user explicitly chooses it and explains why for each affected Mandatory rule. Silence, “just do it,” or an agent-supplied reason cannot authorize it.
- **Guideline** — Give a brief, friendly warning about the tradeoff and recommend following it. Proceed with a conflicting request without requiring confirmation or a reason.

A bypass covers only the stated departure. It leaves shared records unchanged and must remain visible as a deviation during validation.

## Cooperate with the other sources

For every instance task, start with [API discovery](repository.md#discover-the-current-api). Read [Engineering](../engineering/index.md) for platform mechanisms and [AI Integration](../ai-integration/index.md) for AI experiences. Both require fresh product documentation, including for APIs quoted in rules.

Consult the [Experience Hub](../experience-hub.md) when production lessons can inform choices or checks. Surface conflicts with organization records and documented capabilities.

## Current availability

Use a running instance. Setup, deployment, user/role administration, general configuration storage, automatic application validation, and runtime enforcement remain outside scope. Separate observed results from incomplete checks.
