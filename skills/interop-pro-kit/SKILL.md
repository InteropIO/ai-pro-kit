---
name: interop-pro-kit
description: >-
  Use for application interoperability, FDC3, interop.io, io.Connect Desktop,
  io.Connect Browser, io.Manager, io.Insights, io.Intelligence, io.Bridge,
  io.Connect Application Adapters, and apps that participate in the io.Connect
  ecosystem. Activate for questions,
  explanations, research, architecture, development, configuration,
  customization, governance, troubleshooting, validation, and maintenance.
  Also use for cross-application context sharing, channels, intents, and
  methods; io.Assist; and io.Intelligence AI Web, MCP Core, MCP Web, MCP HTTP, Working
  Context, Code Mode, MCP Apps, Workspace Widget, sandbox proxy, sampling,
  elicitation, AI Mastra Bridge, Agent Protocol, io.Assist Anywhere / ACME
  Banking, and official AI Dev Kit templates. Use when the request, conversation, or project
  context establishes this scope, even without an explicit product name or
  a request to use the kit.
---

# Interop Pro Kit

Use the kit to understand, build, configure, govern, and maintain interoperability environments. It connects product documentation, supported tools and templates, production experience, and organization-specific definitions through three cooperating modules.

## Choose the next module

This table is enough for a brief kit overview. For product questions or practical work, read the relevant module before consulting sources or answering. Modules can cooperate within one task; the user need not choose a module.

| Current need | Start here | Bring in another module when… |
| --- | --- | --- |
| Understand a product/API; build, configure, run, debug, or maintain a platform or application | [Engineering](references/engineering/index.md) | Organization contracts or customization choices matter; AI functionality is involved. |
| Define or apply types, rules, governance strategy, or customization requirements; maintain a Governance Repository; assess conformance | [Governance & Customization](references/governance-customization/index.md) | Technical implementation, runtime inspection, or AI behavior needs guidance. |
| Understand or implement io.Intelligence capabilities or AI experiences in the ecosystem | [AI Integration](references/ai-integration/index.md) | Platform mechanics, application integration, or organization contracts affect the AI experience. |

Before choosing or changing interoperability schemas, exchange patterns, or exposed actions, consult Governance & Customization and establish the applicable organization definitions. Use those same definitions during validation.

## Read incrementally

Use the request, conversation, and available project context to identify the task and environment. For unbranded interoperability work, establish the relevant platform without assuming io.Connect. Ask for missing information only when it affects the next decision.

Follow links for the specific need being resolved. Read another module when its responsibility becomes relevant; do not recursively load every linked resource. Reuse guidance already read and stop gathering when the current decision is supported. A conceptual question needs an answer at that level, without platform setup or organization onboarding.

## Use the right sources

**Fresh documentation is mandatory for product behavior.** Base product claims, API choices, and product-dependent changes on official documentation freshly retrieved for the current request, including simple explanations. Training data, remembered APIs, earlier answers, local snapshots, and this skill's orientation are not evidence of product behavior. If fresh evidence is unavailable, report the gap and withhold unsupported claims or changes; do not answer from memory with a disclaimer.

First read the owning module: Engineering and its product guide for platform/service APIs, or AI Integration and the relevant workflow for io.Intelligence. For product documentation, both route to one Markdown-only, index-driven retrieval procedure; web search and HTML documentation are prohibited.

| Resource | Role |
| --- | --- |
| Official documentation | Establishes supported product behavior and APIs. |
| Kit-owned template guidance, catalog, and materializer | Define available presets, selection, ownership, and delivery. AI Integration routes to these resources; these facts do not require documentation retrieval. |
| Official tools and templates | Supply supported execution mechanisms and starting points. |
| Interop Experience Hub | Contributes production implementation and troubleshooting experience when accessible. |
| Organization's Governance Repository | Supplies the maintained interoperability contract when available. |

Apply each source within its role. Surface conflicts between organization requirements and supported product behavior. Prefer supported CLIs and deterministic scripts for repeatable operations; verify their availability and compatibility before use.

## Match claims to evidence

This package provides documentation discovery for io.Connect Browser/Desktop, io.Manager, io.Insights, io.Bridge, Application Adapters, and io.Intelligence. AI Integration also includes official template materialization and project-led integration/diagnosis workflows. Platform connection mechanisms and runtime automation remain to be added. A capability named in a module is not proof of an installed tool or reachable service.

When a required source or environment is unavailable, identify the specific gap and continue work supported by available evidence. Mark dependent assumptions and incomplete checks. Generated code alone does not demonstrate that an application launches or interoperates correctly; report observed behavior separately from expectations.
