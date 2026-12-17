# Governance & Customization

Help builders follow the organization's interoperability contract and owners maintain it. Compliance means conformance with the organization's definitions and conventions.

## Choose the task

Read only the sections needed for the decision. For any server-specific work, follow [API discovery](repository.md#discover-the-current-api) before calls or claims.

| Need | Read next |
| --- | --- |
| Explain the Interop Governance Repository or compare sources | [Purpose](repository.md#purpose). For the kit's rule policy alone, use the section below. Neither needs a connection. |
| Explain this server's API or filters | Stop after discovery if the supporting operations answer the question. |
| Identify available platforms, services or environments | [Find platform definitions](#find-platform-definitions). |
| Connect, read, export or filter records | [Authenticate and verify](repository.md#authenticate-and-verify), then the relevant reads, including [tag navigation](repository.md#navigate-by-tag) for topic searches. |
| Build, customize, diagnose or validate an app or platform | [Application contract](application-contract.md) before choosing schemas, exchange patterns, context or exposed actions. |
| Review policy, propose a strategy or manage records | [Administration](administration.md). For specific advice, jump to [designations](administration.md#recommend-a-designation) or [rule tags](administration.md#categorize-and-manage-rule-tags). |

## Find platform definitions

After API discovery and [identity verification](repository.md#authenticate-and-verify), [look up the definition](repository.md#identify-platform-definitions) for the [session target](../session.md#establish-the-platform). Reuse complete current reads within the task. For inventory alone, stop there. For contract decisions, continue to the [application contract](application-contract.md).

## Handle departures from rules

Follow both kinds by default. Check each [saved designation](repository.md#rules), scope, trigger and explicit exception. An applicable exception needs no bypass. Never infer precedence from scope, order or recency.

- **Mandatory** — Stop before recommending or taking a conflicting action, even if the user seems unaware or asks to skip checks. Name the rule and explain the conflict and the organization's stated reason in plain language. If the records give no reason, say so and describe likely risks as your assessment. Offer a concrete compliant option or a bypass with the user's explanation. Wait for their choice. A bypass requires the user's explicit decision and reason for each affected Mandatory rule. Silence, “just do it” or an agent-supplied reason cannot authorize it.
- **Guideline** — Recommend following it and give a brief, friendly warning about the tradeoff. Allow the requested departure without confirmation or justification.

A bypass covers only the stated departure. It leaves shared records unchanged and remains a deviation during validation.

## Bring in other sources when needed

For product mechanisms, including code quoted in records, use [Engineering](../engineering/index.md) or [AI Integration](../ai-integration/index.md) for AI experiences. Both require fresh official documentation. Consult the [Experience Hub](../experience-hub.md) when production lessons can affect a practical choice or check. Surface conflicts with organization definitions or documented capabilities.

This module covers running instances. Setup, deployment, user/role administration, general configuration storage, automatic application validation and runtime enforcement remain outside scope.
