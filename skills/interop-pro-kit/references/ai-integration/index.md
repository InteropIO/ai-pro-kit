# AI Integration

Help the development agent add AI capabilities to platforms and applications using io.Intelligence and the existing AI Dev Kit. Distinguish the agent doing the development from the AI experience being built for end users.

## Choose the capability

Start with the intended user experience and the information or actions it needs. Establish the target application or platform from available context. For a conceptual question, explain the relevant capability without requiring a running environment.

| Need | Relevant capability | Initial action |
| --- | --- | --- |
| Start from an assistant experience | io.Assist | Establish the interface and functionality to retain or customize. |
| Build a custom chat or ambient AI experience | AI Web | Identify the experience, its host application, and required interactions. |
| Make application actions available as AI tools | MCP Web and MCP HTTP | Identify the actions and their contracts, then consult the appropriate integration guidance. |
| Give an AI experience awareness of the user's work | Working Context | Identify relevant workspace, application state, shared context, and signals actually made available. |
| Discover functions and compose tool calls in code | Code Mode | Establish the intended workflow and available functions before designing the composition. |
| Start from supported implementations | AI Dev Kit documentation guidance, template materializer, official templates | Locate the existing kit and verify compatibility and documented usage before reuse. |

This map defines the module's scope. Detailed capability references and a verified connection to the existing AI Dev Kit are not bundled yet.

## Reuse and connect

Build on the AI Dev Kit's maintained documentation guidance, template materializer script, and official templates. Verify their location and applicability from available official sources or supplied project context. Follow their documented usage; do not invent package names, script paths, or template commands.

Read [Governance & Customization](../governance-customization/index.md) before choosing shared data structures, exchange patterns, or exposed actions, and apply the relevant organization contract. Existing methods or intents may be suitable starting points for tools; establish their semantics and the required integration rather than assuming they are already exposed.

Read [Engineering](../engineering/index.md) when platform discovery, application integration, configuration, registration, launch, debugging, or runtime inspection is needed. Carry the AI capability into the same environment and workflow as the application it serves.

Validate the intended interaction using relevant evidence: context actually received, actions actually invoked, and resulting application behavior. Qualify assumptions about signals or tools that were unavailable during checking.

## Current availability

This package establishes the reuse and routing approach; it does not yet include or connect the AI Dev Kit resources. If they cannot be located, identify that dependency and continue work supported by available documentation and project evidence.

MCP Web and MCP HTTP here describe capabilities of the resulting product. Their presence does not install tools for the development agent. For development operations, use supported CLI tools or deterministic scripts where available, and distinguish implemented behavior from behavior observed in the target environment.
