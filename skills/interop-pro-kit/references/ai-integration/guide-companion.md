# io.Assist Anywhere guide companion

Use for starting, following, explaining, or unblocking io.Assist Anywhere, its ACME Banking sample, or an existing guide checkout. This workflow preserves the learner's progress; it is not a chapter summary or a second tutorial.

## Discover the current checkpoint

Freshly fetch the AI index and identify the guide introduction, prerequisites, and chapter matching the user's question. Discover chapter names, order, repository locations, commands, environment requirements, and checkpoints from those documents. Do not maintain a numbered chapter map or assume old ports, paths, licenses, provider keys, or topology.

For getting started, inspect any existing checkout before retrieving another one. Obtain repository/source locations from the fetched guide and use its setup instructions. Keep real license/model-provider keys in intended local environment files, outside committed source. Backend readiness is required when the current checkpoint needs it, not to read the guide or use this kit.

For chapter-specific work, infer from the project: checkout, current chapter, last successful checkpoint, React/Angular path, frontend/backend process state, exact command and working directory, first error, and local changes. Ask only for the missing distinction that changes the next step. Do not force a frontend choice before the guide requires it.

## Preserve the learner's work

Distinguish the starter/working project, completed solution, and separate backend using current guide instructions. Edit the working project. The solution is a comparison source for the relevant area, not a replacement for the learner's files; it may already contain later topology changes.

Read the exact chapter before answering, then only its necessary API references and local workflows. Explain the missing reasoning in the context of observed progress. Separate the chapter's requested change, the current public contract, and what the learner's implementation actually does. Preserve existing framework, earlier working features, and unrelated changes.

## Track topology changes by responsibility

Search the current guide for the transition being attempted: platform-hosted versus app-hosted MCP Web, backend bridge, packaged assistant, Working Context, app/workspace discovery metadata, Code Mode, MCP Apps, Desktop hosting, dedicated MCP HTTP, or custom AI Web. Compare old/new owners in that chapter before removing or adding processes. Do not apply a later architecture to an earlier checkpoint or leave duplicate owners after a documented move.

Use [MCP guidance](mcp.md) for transport/discovery; [backend guidance](backends.md) for protocol routes; [frontends](frontends.md) for React/Angular or custom UI; and the module's capability workflows for the particular optional feature. Use [Engineering](../engineering/index.md) for platform hosting or application definitions. Avoid loading every workflow merely because the full tutorial eventually uses it.

## Return to an observable checkpoint

Capture the first failing command or interaction and compare it with the freshly read chapter. Distinguish environment/build, platform launch, server/client topology, backend, frontend, context, metadata, assets, and UI lifecycle. Prove the first failed boundary, make the smallest supported repair, and rerun the chapter's relevant check.

A child application opened directly may not reproduce its hosted behavior. Verify the documented launch context before claiming success. Do not advance to hide an unresolved checkpoint or discard local work. Report the exact checkpoint reached and the runtime evidence still unavailable.
