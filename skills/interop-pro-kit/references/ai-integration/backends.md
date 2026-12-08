# Backend integration and diagnosis

Use to connect an existing Mastra runtime, implement an adapter for another runtime, or investigate Agent Protocol discovery, streaming, tools, or persistence. Backend business-agent construction is outside this workflow.

## Locate the contract

From the current AI index, find AI Server/Agent Protocol and the relevant frontend references. For Mastra, also find AI Mastra Bridge overview, API, routes/events, and examples. AI Mastra Bridge is an agent-backend adapter; io.Bridge is a separate platform-connectivity product.

Read the current protocol's conformance levels against the frontend features actually required. AG-UI familiarity alone is insufficient: retrieve io.Intelligence's route, event, persistence, and tool-continuation contracts. Do not embed a copied route inventory or infer support from a backend's native streaming API.

| Boundary | Details to retrieve and evidence to inspect |
| --- | --- |
| HTTP and discovery | Origin/prefix, route registration, public agent shape, middleware/auth/CORS, frontend target |
| Run input and conversion | Required fields, supported message roles, passthrough/forwarded properties, model versus storage versus wire shapes |
| Stream | Response content type, lifecycle and terminal events, balanced text/tool sequences, argument assembly, cancellation/errors |
| Tools | Frontend versus server ownership, result callback, correlation and continuation, mixed turns, result emission |
| History | Thread/message operations, resource scoping, ordering/pagination, storage availability, replay correlation |
| Mastra integration | Bridge factory/route registration, startup prerequisites and peers, memory, runtime-event translation |

## Integrate the existing runtime

Inspect the runtime, HTTP framework, middleware, agents, tool registrations, storage, and cancellation handling. For Mastra, verify the documented bridge and dependency requirements, registration surface, prefix, and memory setup before adding routes. Preserve host authentication and deployment conventions. Do not confuse route construction with registration or a backend URL with proof that the required protocol is exposed.

For another runtime, separate request validation, runtime invocation, event translation, tool coordination, and persistence. Implement the documented scope required by the frontend. Preserve correlation through message conversion and tool-result replay. Check which roles and unknown properties the contract permits instead of forwarding arbitrary history to the model. Resource identifiers are not authorization; retain the application's ownership checks.

## Trace the first failure

Start with route/auth evidence, then input conversion, invocation, raw stream, tool coordination, persistence, and terminal cleanup. Record the exact request, response, and first event that differs from the fetched contract. If streaming works but history fails, inspect storage and resource scoping independently.

For a stalled frontend tool, follow declaration → runtime selection → emitted call → frontend execution → result callback → active-run continuation. Check IDs, prefix/auth, pending-call lifetime, and the documented continuation semantics before starting another run. For duplicate execution, identify the owner rather than assuming every visible tool event requires frontend execution.

In Mastra, inspect actual route inclusion, memory configuration, translation, and middleware that might buffer or consume the stream. If the wire contract is sound, continue in [frontend state](frontends.md). Report unsupported alignment mismatches and evidence gaps; do not fabricate historical compatibility or claim a runtime fix from static code alone.
