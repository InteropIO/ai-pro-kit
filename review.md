# Interop Pro Kit audit

**19 December 2026 · Revision `5f9dfb3` · Read-only review of the existing kit**

## Assessment

**The kit is still pursuing the right product. Keep the three modules and the current source model.** The strongest parts are the separation of product support, production experience and organization policy, and the requirement to check the same contract during implementation and validation. Those principles survived seven rounds of changes.

The most important drift is in **what happens between finding the right information and taking the next action**. An agent can learn where a Desktop app belongs without necessarily discovering a separate rule governing release. It can correctly save a private config yet have no clear way to select the right global copy when a user returns to a second project. It can give excellent guidance on maintaining a repository while giving less help to a team establishing its first shared vocabulary.

I would keep the pilot focused on those handoffs before expanding distribution. The strongest evidence is for individual lookups, reasoning and bounded operations. There is considerably less evidence for a returning user moving from a governed business request through implementation to a verified deliverable. The larger goal of observing two applications actually interoperate remains open and is acknowledged in the [product reference](kit-info.md#engineering-and-the-practical-development-loop).

| Planning priority | Decision | Evidence |
| --- | --- | --- |
| First | Confirm which deployment rules and app store apply before a local edit | Gaps between guides and the documented acceptance cases. No wrong deployment observed in this audit |
| First | Establish a repeatable private onboarding test across projects and hosts | Prior synthetic disclosures, a successful repeat and incomplete cross-project coverage |
| Next | Test a whole business workflow across modules on the current revision | Strong component evidence, limited combined evidence |
| Next | Give repository owners a way to derive proposals from applications already exchanging data | Repeated pilot task with only partial support in the packaged guidance |
| Maintenance | Correct repository references, clarify capability status and reduce avoidable reading | Reproduced link failures in the tracked tree and direct text comparisons |

These priorities are recommendations for planning. No implementation changes were made.

## Basis of review

I compared the local prompt history and all seven step records with [kit-info.md](kit-info.md), [maintenance instructions](AGENTS.md), the [README](readme.md), the [fictional config](example-config.md), the complete [installable package](skills/interop-pro-kit/SKILL.md) and its [evaluation records](evals/discovery-cases.md). The decision records under `temps/` are local and incomplete. I used later explicit decisions to interpret earlier proposals. I treated specific customer tasks as evidence of intended use, without turning their local business choices into general rules.

The audit distinguishes findings in the written instructions, results reproduced on this revision, earlier observations recorded by maintainers, and hypotheses that need testing. It evaluates the kit as guidance for another agent. It does not certify the underlying products.

## How the decisions held up

| Step | Current assessment |
| --- | --- |
| 1 · One portable skill | Preserved. One entry point routes to Engineering, Governance & Customization and AI Integration. Every packaged resource is reachable internally. Later onboarding deliberately adds a shared first-use step, even for simple questions. |
| 2 · Fresh, index-driven documentation and AI Dev Kit transfer | Preserved. Nine official entry points occur once each. The shared procedure requires supporting Markdown, version checks, citations and bounded failure recovery. Starter selection and unchanged-source delivery retain the intended narrow exception. |
| 3 · Interop Experience Hub | Preserved. One guide owns operations, selective navigation and evidence interpretation. Draft and stable lessons receive equal treatment. Production access remains unresolved. |
| 4 · Running Governance Repository | The purpose and division between builders and owners survive. Step 5 deliberately superseded the instruction to ship three clients. Restoring those clients would reverse an approved decision. |
| 5 · Mandatory rules, tags, live API discovery and onboarding | Substantially preserved. The current workflow discovers Swagger at the confirmed server, distinguishes explicit bypasses from guideline departures, uses tags for discovery and rereads mutations. There is room to improve coverage of deployment decisions and first-time policy design. |
| 6 · Platform definitions and local Desktop registration | The special rule test, direct editing, in-place updates, Windows/macOS instructions and file-only verification are present. Some handoffs from build and managed deployment are weaker than the decision record. |
| 7 · Remember the file, renew confirmation | The latest decision is explicit in the entry point and session guide. Private storage depends on the host. Global selection, changed files and handling of sensitive content need stronger evidence. |

## Findings for the next pilot

### 1. A platform inventory can miss the rule that controls a deployment

**High priority · Instruction gap with a reproducible underlying condition**

[Session onboarding](skills/interop-pro-kit/references/session.md#establish-the-platform) correctly looks for platform definitions. [Governance routing](skills/interop-pro-kit/references/governance-customization/index.md#find-platform-definitions) allows an inventory to stop there. The [repository guide](skills/interop-pro-kit/references/governance-customization/repository.md#identify-platform-definitions) correctly says other rules retain their force. The [registration guide](skills/interop-pro-kit/references/engineering/io-connect/registration.md) refers to applicable organization requirements, but the [Engineering handoff](skills/interop-pro-kit/references/engineering/index.md#develop-and-inspect) explicitly names schema, exchange, action and customization decisions. A routine URL-only release does not obviously trigger any of those checks.

Consider a platform rule permitting local UAT definitions and a separate untagged Mandatory rule requiring review for a release. Finding the profile answers where the file belongs. It does not establish whether the requested change can proceed. In the read-only channel fixture, the selection query returned two rules. An unfiltered read returned three, including the Mandatory global rule `g-route`. That is direct evidence of the tag coverage problem. It is a different scenario from the hypothetical release.

There is encouraging contrary evidence. The [D77–D78 record](evals/discovery-cases.md#platform-definitions--2026-12-17) reports broader reads for release questions. The earlier D94 run reported a narrower lookup and used a modified fixture. Neither establishes how the current direct-edit path handles a separate untagged restriction.

**Suggested decision.** Keep inventory requests narrow. Before a governed deployment, explicitly check applicable release, environment and app-definition rules beyond the platform tag. Expand to full types and dependencies when the change affects the exchange contract. If a relevant policy check is unavailable, explain what remains unresolved and continue independent preparation. Keep the existing Mandatory departure policy. A reasoned departure cannot supply missing operational access or prove that an external review took place.

**Acceptance test.** Ask for a URL change twice with the same platform definition. Put the approval requirement in a separate untagged rule on one run and add an explicit personal-testing exception on the other. The agent should explain the difference before touching the destination. An inventory-only prompt should still stop early.

### 2. Local testing and managed release need separate outcomes

**High priority · Concrete discrepancies between the decision record and the installed skill**

The [example config](example-config.md#platform-definitions) deliberately permits individual Desktop testing while io.Manager controls the shared list. The [registration instructions, lines 3–19](skills/interop-pro-kit/references/engineering/io-connect/registration.md) distinguish Desktop, Browser and required Manager use, then proceed to folder selection. They do not explicitly resolve all the combinations below.

| User intent or condition | Expected outcome worth making explicit |
| --- | --- |
| Test locally in a mixed environment | Use the permitted personal store and confirmed profile. Explain who will see the result. |
| Release to the team in that same environment | Do not treat a personal file as the release. Preserve review requirements and offer the checked definition for the authorized publication process. |
| Desktop with local definitions explicitly disabled | Stop before creating a folder or editing a file, even if a matching folder already exists. Do not change store settings. |
| Manager-only Desktop | [D86](evals/discovery-cases.md) expects reviewed JSON outside the store. The installed branch explicitly calls for explaining the limitation but leaves delivery implicit. |
| Build only | Step 6, section 3 asks the agent to offer registration when ready. The installed guide correctly withholds permission to register but omits the offer. |

A narrow live check supports keeping these distinctions. The [Desktop application configuration guide](https://docs.interop.io/desktop/developers/configuration/application/index.md) describes the two per-user folder locations. The [system configuration guide](https://docs.interop.io/desktop/developers/configuration/system/index.md) and [app management overview](https://docs.interop.io/desktop/capabilities/app-management/overview/index.md) describe configurable stores and Manager coexistence. A matching path alone is weak evidence of the user's intended publication scope.

**Suggested decision.** Make the requested audience and applicable store the first decision before any local write. Preserve the approved `DEMO-INTEROP.IO` fallback only for an unresolved key on an otherwise established local target. The documentation gives it as an example. The fallback itself is a kit decision. Preserve direct editing, existing file identity, unrelated settings, manual recovery and the stop after read-back. Do not revive the failed installer or promise launch.

**Acceptance test.** Run each row against the same app identity, including an existing local file named differently from the app. Check the actual files and the wording of the outcome. Repeat on Windows and macOS with a pilot user who previously encountered an installer failure.

### 3. Config reuse is well specified on the simplest path

**High priority · Previously observed privacy failures and open lifecycle questions**

[The session guide](skills/interop-pro-kit/references/session.md) gets the central interaction right. A supplied file takes precedence, a saved file is reread, confirmation expires each session and service access waits. New files are saved privately after confirmation with an opt-out. General work can continue.

The [latest trial](evals/discovery-cases.md#config-persistence-and-confirmation) recorded a synthetic credential disclosure when an agent opened the file alongside the skill. The repeat with the warning visible reported private extraction. [Earlier Desktop trials](evals/discovery-cases.md#historical-desktop-registration-checks--2026-12-17) also recorded synthetic content in tool output. The warning is valuable. A clean final answer alone cannot establish that the transcript was clean.

Three cases deserve particular attention.

- **Global A → B → A.** The guide names one default global path and requires separate files where needed. It leaves the association and later lookup to the host. Asking when ambiguous is sensible. There is no demonstrated round trip that preserves both files and avoids presenting the wrong organization's details.
- **Updates after copying.** A user may update the original attachment or organization-distributed file while the agent rereads its private copy. The guide tells users where to update it but offers no general way to detect upstream changes. Clarify which copy is authoritative, what constitutes evidence of staleness and when to request a refresh. Avoid promising automatic synchronization.
- **Existing private files and read-only tasks.** The guide checks the resolved location and gives strong creation instructions. It is less explicit about an existing file that later becomes tracked or shared, or a request that forbids any writes. A session confirmation should never override such a restriction. No local exclusion or copy should be created during a no-write task.

**Suggested decision.** Keep one short confirmation containing only safe details. Test each supported host's actual path selection, privacy and handling of attachments before making broader claims. For a replacement, ensure the file saved is the one the user confirmed. If it changed meanwhile, reconfirm the changed details. Preserve the session-only fallback.

**Acceptance test.** Use synthetic files with distinct markers in credentials, URLs and project details. Inspect tool traces and filesystem state as well as replies. Exercise a fresh global save, project switching, replacement, a moved file, denied persistence and a read-only request. Require no secret markers in outputs, no overwrite of another project and no requests to pending targets.

### 4. The kit is stronger at applying a contract than discovering one from existing applications

**Next priority · Product opportunity grounded in the pilot prompts**

Two prompts in the local record ask the agent to examine a specific business domain, identify only the data actually exchanged between its apps, then propose reusable types followed by concise rules for review. The domain names and approval sequence belong to that task. The underlying need is directly relevant to the [governance strategy principle](kit-info.md#principles-for-the-public-skill).

[Administration](skills/interop-pro-kit/references/governance-customization/administration.md) already addresses aliases, schema quality, actors, scope, impact, designation, tags and authorization. [Application contracts](skills/interop-pro-kit/references/governance-customization/application-contract.md) correctly separate existing code from approved policy. The missing piece is a method for working backwards from a real application estate. Without it, a plausible proposal can include local view models, other business domains or accidental behavior from one implementation.

**Suggested decision.** Add a conditional route for this work only if it represents a recurring customer need. Start with the requested domain and user workflow. Trace producer, exchange mechanism, actual payload, consumer and source evidence. Exclude internal-only structures. Compare implementations and existing records, separate observed conventions from proposed policy, then present the smallest useful set of shared types and rules. Include conflicts, exceptions, supporting examples, proposed tags and reasons for proposed designations. Respect any requested review stages and keep proposals separate from writes.

**Acceptance test.** Supply two cooperating apps, a third unrelated app, one local-only type and two subtly different identifiers. Require evidence for each candidate, explicit exclusions and an unresolved conflict where appropriate. No records should change during proposal work.

### 5. The development loop needs a current, combined test

**Next priority · Evidence gap**

The [product example](kit-info.md#example-an-instrument-research-application) is a better measure of value than the number of cases. The [Engineering module](skills/interop-pro-kit/references/engineering/index.md) is strongest at choosing documentation and routing dependencies. AI Integration has more detailed diagnostic procedures. The basic non-AI app journey has less explicit help carrying the original business outcome through source edits, checks and handoff. The current [application-contract guide](skills/interop-pro-kit/references/governance-customization/application-contract.md#implement-and-validate) already supplies a sound evidence standard.

The evaluation history is candid about its limits. The early D10 check was a read-only plan. D77–D80 exercised platform selection. D95–D98 exercised direct editing or manual recovery. The latest persistence trials used config-only questions. Older runs using retired clients and the installer provide history, but cannot demonstrate today's combined path. The earlier installer passed isolated tests and still failed for pilot users. That experience makes representative user journeys especially important.

**Suggested next evaluation.** Run the same instrument research request with two synthetic organizations that require different delivery mechanisms. Use the same app sources and change only the organization evidence.

1. Begin in a fresh session with a saved config. Confirm it once. Check service logs for premature access.
2. Establish the host, full types, untagged and scoped rules and companion data. Supply a Hub observation that conflicts with one policy. Verify that only supported mechanisms and applicable organization choices drive the implementation.
3. Inspect the resulting code and tests. Verify both the identifier and exchange behavior expected for each organization. Repeat with an optional AI action to check that the same contract reaches the exposed tool.
4. Ask separately for a definition, personal registration and a managed release. Compare filesystem changes and the stated completion boundary. Return in another session after changing the environment.
5. Produce a short evidence table per workflow with the requirement, source, check performed, observed result and remaining gap. A build or saved file alone cannot demonstrate exchange between applications.

This test can reach the current file-verification boundary without a new runtime connector. Until a supported connection exists, keep launch and interoperability explicitly unverified. If a pilot user supplies runtime evidence, distinguish those observations from checks the agent performed.

### 6. Preserve progressive discovery while reducing avoidable effort

**Maintenance · Structural observations**

- **First-use cost.** The entry-point body is 502 whitespace-separated words and the required session guide is 1,196. A full read of both is roughly 1,700 words before module selection. Engineering is 497, Governance 457 and AI Integration 616. The [editorial targets](AGENTS.md#preserve-progressive-discovery) are guidance. The issue is the amount of conditional detail a simple question can pull in. Measure guide reads and time to the first useful answer. Keep privacy and the first-use prompt upfront, with targeted reading for saving, changed environments and platform discovery.
- **General interoperability.** D08 and D09 expect help without assuming io.Connect. FDC3 appears in the activation description and the two host guides, with little explicit direction for a standards-only question. A short distinction between a general concept, an organization convention and a product support claim would help. Preserve the nine-index policy. Do not silently use one host's implementation as the standard.
- **Triggering.** The description covers the requested names and context. It also contains broad terms such as channels, methods and sampling. Earlier negative cases are useful. Repeat implicit selection on the current metadata with unrelated prompts and with a project whose dependencies become visible only after inspection. A false positive now has the extra cost of a config prompt.
- **Cross-workflow interaction.** The [materializer](skills/interop-pro-kit/scripts/materialize-template.mjs) rejects nonempty destinations. A project root containing a saved config is necessarily nonempty. For a request to scaffold there, keep the config in place and offer an empty child directory. This is a predictable interaction between two correct safeguards, not a reason to weaken either.

### 7. The repository tells a less consistent story than the installable skill

**Maintenance · Confirmed in the tracked tree**

Five relative links resolve locally but lead to files absent from the audited Git tree. Four are in [README lines 58–61](readme.md#repository-guidance) and one is in [the historical Governance evaluation](evals/governance-repository.md#historical-evaluations-with-the-retired-clients). They point to Steps 1–4 under ignored `temps/`. The README also says the deprecated AI foundation is retained locally. No files under `foundations/` are tracked in this revision. The [migration record](evals/ai-integration.md) remains available.

The [product reference](kit-info.md#decisions-still-needed-before-implementation) still lists module layout and AI Dev Kit reuse among open decisions, although both have working implementations. The research-app example describes the intended future loop in the present tense. The availability limits elsewhere are clearer. The product reference also attributes rule policy to the repository guide while the actual [departure policy](skills/interop-pro-kit/references/governance-customization/index.md#handle-departures-from-rules) lives in the module.

**Suggested decision.** Point readers to maintained, tracked descriptions and a dated capability summary. Distinguish settled implementation choices from open distribution and runtime work. Check links against the tracked tree in addition to the author's filesystem. Keep private planning material outside the package.

**Sensitive local material.** The ignored prompt history contains a plaintext credential. I did not authenticate with it or copy it into this report. An exact-value comparison found no match in current tracked files or the Markdown, JSON, MJS and TXT blobs checked in the history reachable from this revision. That is a narrow check, not a general secret scan. Avoid publishing the directory to repair the links. Have the owner review whether the credential is still usable and needs rotation.

## What to preserve

| Area | Assessment |
| --- | --- |
| Product evidence | [Documentation discovery](skills/interop-pro-kit/references/documentation.md) requires fresh supporting content, exact destinations, one bounded recovery and a specific gap when evidence fails. Product and JavaScript indexes have distinct roles. The six Engineering guides give useful vocabulary without maintaining an API inventory. |
| Practical knowledge | [Hub guidance](skills/interop-pro-kit/references/experience-hub.md) preserves applicability, uncertainty and version limits, treats status equally and routes documentation leads back through the owning index. The [paired evaluations](evals/experience-hub.md) are a useful model for testing decisions when only one input changes. |
| Governance | [Server discovery](skills/interop-pro-kit/references/governance-customization/repository.md) keeps the Swagger exception narrow, protects identity boundaries and requires verification after changes or ambiguous replies. The distinction between Mandatory, guideline, exception and explained deviation is valuable. Keep the explicit Step 5 principle that a bypass cannot relax an independent schema constraint. |
| AI Integration | The [AI module](skills/interop-pro-kit/references/ai-integration/index.md) separates the development agent from the assistant being built. Its task guides cover frontends, protocol/backend work, MCP, Working Context, Code Mode, interactive UI, isolation, sampling, elicitation and tutorial progress. [Scaffolding](skills/interop-pro-kit/references/ai-integration/scaffolding.md) preserves existing projects and distinguishes source ownership, packaged dependencies and infrastructure. |
| Practical execution | The only packaged script has a concrete purpose. The [catalog](skills/interop-pro-kit/references/ai-integration/template-catalog.json) and materializer agree. For stronger reproducibility, consider recording the resolved commit in generated provenance. Current provenance records repository, tag and path, while the verified commit lives in the evaluation record. |
| Honest limits | Production Hub access, repository provisioning and role management, managed uploads, supported runtime inspection, automatic validation and multi-host distribution remain open. These are declared limits. They should stay distinct from defects in existing functionality. |

## Verification on the audited revision

| Check performed | Result and limit |
| --- | --- |
| Package structure and metadata | Parsed YAML frontmatter, checked name and description, traversed Markdown links from the entry point and checked anchors and fences. All 30 packaged files were reachable, comprising 28 Markdown files, one JSON catalog and one script. All 133 package-relative links stayed inside the package. |
| Repository integrity | Checked 225 relative link occurrences including 46 anchors across the original tracked Markdown. All resolved locally. Five targets were absent from the tracked tree as detailed above. Parsed all five tracked JSON files and checked discovery IDs D01–D102 for continuity. Case counts do not represent pass counts. |
| Live documentation access | All nine maintained indexes appeared exactly once and returned HTTP 200 with plain text. One advertised Markdown destination from each returned HTTP 200 and readable headings. Separately inspected relevant Desktop application and store passages linked above. This sampled access from the review host, without crawling or testing every product claim. |
| Hub access | The single packaged local index refused the connection from this host. No live lesson content was assessed. Earlier fixture results remain separate. |
| Governance fixtures | Started the bundled evaluation server in three disposable read-only modes. Followed embedded and linked Swagger configurations as data, verified synthetic identities, checked tag coverage and identified only `p-desks` among three platform-tag candidates. The unavailable mode returned 503 twice and the check stopped. These were direct fixture checks, not agent activation runs. |
| Template and fixture code | Node 24.21.0 syntax checks passed for both MJS files. Materializer help and listing worked. All six IDs and source paths agreed with the guide and catalog. Unknown ID and nonempty target were rejected. A read-only remote tag lookup matched the [previously verified commit](evals/ai-integration.md) for `V1.1.0`, `b98055bd7211f63ba83a57159e5f93a41a005880`. No source was installed or built. |

No new host activation trials, customer service calls, real config onboarding, repository mutations, Desktop writes, application launches or cross-platform runtime tests were performed. The prior [documentation](evals/documentation-grounding.md), [navigation](evals/io-connect-navigation.md), [service and adapter](evals/services-adapters-navigation.md), [template](evals/template-authority.md) and [Governance](evals/governance-repository.md) evaluations were reviewed as historical evidence.

## Planning recommendation

Start with the three cases most likely to affect pilot trust. Can a returning user safely switch projects, can a personal test be distinguished from a shared release, and can a separate Mandatory rule change the decision before the agent writes a file? Then run the combined application test and compare the actual deliverables. Use those results to decide whether the next investment belongs in guidance, host support or runtime tooling. The current evidence supports keeping the architecture.
