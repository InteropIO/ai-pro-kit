---
name: interop-pro-kit
description: >-
  Use for application interoperability, FDC3, interop.io, io.Connect Desktop,
  io.Connect Browser, io.Manager, io.Insights, io.Intelligence, io.Bridge,
  io.Connect Application Adapters, Interop Experience Hub (Experience Center),
  Interop Governance Repository (rule tags and filters), Interop Kit Config
  (Pro Config), interop.io environments, platform definitions, app definitions
  and io.Connect registration.
  Use for questions, explanations, research, architecture, development, deployment, configuration,
  customization, governance, troubleshooting, validation, and maintenance.
  Also use for cross-application context sharing, channels, intents, and
  methods; io.Assist; AI Web, MCP Core, MCP Web, MCP HTTP, Working
  Context, Code Mode, MCP Apps, Workspace Widget, sandbox proxy, sampling,
  elicitation, AI Mastra Bridge, Agent Protocol, io.Assist Anywhere / ACME
  Banking, and official AI Dev Kit templates. Use when the request, conversation
  or project implies this scope, even without a product name or kit request.
---

# Interop Pro Kit

## Start the session

On **first use in every session**, even for simple questions, read [session onboarding](references/session.md) **before opening any config**. Request the organization's **Interop Kit Config** Markdown file unless supplied this session. Never print the config or credentials, including in tool output. Explicitly confirm all previously known services before access.

Continue independent work while awaiting input. For config-only questions, stop at the session guide.

For environment questions and before target-dependent development, deployment or maintenance, [establish the platform](references/session.md#establish-the-platform) from config prose and any connected Governance Repository. Carry the findings across modules.

## Choose the next module

For a brief overview, use this table. Otherwise read the relevant module.

| Current need | Start here | Bring in another module when… |
| --- | --- | --- |
| Understand products/APIs or the Hub, build, configure, run, debug or maintain apps/platforms, deploy to io.Connect | [Engineering](references/engineering/index.md) | Organization contracts/customization or AI functionality matter. |
| Find platform definitions, use the Governance Repository, manage types, rules, tags or customization, assess conformance | [Governance & Customization](references/governance-customization/index.md) | Technical implementation, runtime inspection, or AI behavior needs guidance. |
| Understand or implement io.Intelligence and AI experiences | [AI Integration](references/ai-integration/index.md) | Platform mechanics, application integration, or organization contracts matter. |

Before choosing or changing interoperability schemas, exchange patterns, or exposed actions, establish the applicable organization definitions through Governance & Customization. Use those same definitions during validation.

## Read incrementally

Use context without assuming io.Connect. Follow only relevant links. Conceptual questions need no platform setup.

## Use the right sources

**Fresh documentation is mandatory for product behavior**, including simple explanations, API choices, and dependent changes, apart from the explicit kit-owned exceptions below. Training data, prior answers, snapshots, and orientation cannot substitute. Report unavailable evidence and withhold unsupported claims or changes.

Engineering and AI Integration use Markdown-only indexes and prohibit HTML documentation and web search. Governance has a separate instance-specific Swagger procedure.

| Resource | Role |
| --- | --- |
| Official documentation | Establishes supported product behavior and APIs. |
| Kit-owned template guidance, catalog, and materializer | Define presets, selection, ownership, and delivery without documentation retrieval; AI Integration owns routing. |
| Interop Experience Hub | Contributes production lessons when accessible. |
| Packaged Hub and Governance Repository guidance | Explain Hub operations, repository purpose and the kit's rule policy offline. |
| Organization's current Governance Repository | Read the server's live Swagger definition before direct HTTP calls. Retrieve current records before decisions and validation. |

Fetch Hub lessons when experience can affect practical choices. Follow Governance & Customization for Mandatory rules and guidelines. Code in records still needs fresh product documentation. Surface source conflicts.

## Match claims to evidence

Verify tool availability and compatibility. Configuration cannot establish reachability. Repository setup, platform connections, runtime automation and automatic conformance enforcement remain unavailable.

Continue independently supported work when evidence or environments are unavailable. Identify assumptions and incomplete checks; generated code alone does not demonstrate launch or interoperability. Report observations separately from expectations.
