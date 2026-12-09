# Step 3 proposal: Integrate the Interop Experience Hub

**Status: implemented, with draft and stable lessons treated equally.** Prepared and implemented on 9 December 2026 after reading [kit-info.md](../kit-info.md), the [README](../readme.md), [AGENTS.md](../AGENTS.md), the previous proposals, the current skill, and the discovery cases, and exploring the locally running Hub.

This proposal adds a practical knowledge source to the existing three-module kit. It does not create a fourth module. The user approved implementation with one correction: lesson status must not affect selection, priority, trust, or use. Any future preference for stable lessons requires a separate policy change.

## 1. What the agent must understand

The **Interop Experience Hub** is an interop.io product in development that distills more than fifteen years of production experience in large financial enterprises into connected lessons. It is an online, wiki-style knowledge base of Markdown pages, organized into topics and linked by relatedness. Its sources include implementation experience, support discussions, issue histories, and internal knowledge. A lesson can be created from, and subsequently improved by, multiple sources. It is a maintained synthesis of what was learned, rather than a summary of one ticket or conversation.

Official documentation teaches the agent the products: their capabilities, supported contracts, configuration, and APIs. The Hub teaches the agent how experience can improve its approach: which patterns have worked, what pitfalls to anticipate, why an apparently reasonable approach failed, which environmental details matter, and what to inspect or validate. The distinction is **product knowledge plus production experience**.

The kit must teach the agent to use this knowledge before making practical choices, as well as when investigating failures. Merely mentioning that the Hub exists, or consulting it only after documentation fails, would miss much of its value.

There is no official public documentation for the Hub itself. The skill must therefore contain the complete operating knowledge needed to understand, access, navigate, interpret, and apply it. The agent must not look for a Hub manual in product documentation, web search, or training data.

**Packaging boundary:** all knowledge about using the Hub belongs in the installable package; the evolving lesson corpus remains in the Hub and is fetched for the task. This follows the requested index-based access model and preserves the separation between the public skill and privately managed knowledge in `kit-info.md`. We will not bundle a snapshot of the lessons or make consuming agents depend on this proposal.

## 2. What the local exploration established

The supplied entry point, [the local Hub index](http://localhost:5173/index.md), returned HTTP 200 with `text/markdown`. The five topic pages and eight lesson pages sampled below also returned HTTP 200 with `text/markdown`, without supplying credentials. This establishes access from this authoring environment, not from every agent host or a future production deployment.

The live index currently calls the site **“Interop Experience Center.”** The skill will use the requested product name, **Interop Experience Hub**, and explain that the current local index uses that alternate title. The title must not be used as a brittle validity check.

### Observed navigation

- The index groups topics by product and provides topic titles, descriptions, URLs, and page counts. Current groups include io.Connect, io.Manager, and io.Insights; this is an observation, not a coverage promise or a taxonomy to copy into the skill.
- Topic pages have Markdown frontmatter with `type: Topic`, `title`, `description`, and `topics`, followed by lesson links and substantive descriptions.
- A lesson can belong to multiple topics and be linked from a topic outside its URL's apparent product or directory. For example, the Manager topic links to a layout-sharing lesson stored under io.Connect. Navigation must follow the supplied links rather than infer ownership or applicability from paths.
- Lesson frontmatter supplies discovery, applicability, provenance, and review information. Bodies explain the experience and its limits, using different structures such as symptom/cause/fix, mistake/consequence/alternative, or when/approach/result.
- `related` entries contain a path and description. In the sampled pages, these paths are root-relative; body links also provide absolute URLs. Standard resolution of a supplied relative link against the fetched page is needed. Constructing a destination from a title is not.
- `docs` entries provide official Markdown URLs with a `for` explanation. They connect the lesson to the relevant product contract; they do not make the lesson an official API reference.

### Sampled material and its relevance

Read topic pages: [Workspaces](http://localhost:5173/io-connect/workspaces.md), [FDC3](http://localhost:5173/io-connect/fdc3.md), [Browser platform](http://localhost:5173/io-connect/browser-platform.md), [io.Manager](http://localhost:5173/io-manager/io-manager.md), and [io.Insights](http://localhost:5173/io-insights/io-insights.md).

| Lesson read | What it established for the skill design |
| --- | --- |
| [Restricting apps in a workspace](http://localhost:5173/io-connect/workspaces/restrict-apps-in-workspace-app-restrictions.md) | Lessons can distinguish approaches by version, identify ownership costs, and retain unanswered applicability questions. |
| [Preventing Workspace Frames from combining](http://localhost:5173/io-connect/workspaces/prevent-workspace-frames-from-combining.md) | A useful match can describe an explicitly unsupported workaround whose adoption and integration details remain unknown. |
| [An app in an application-created iframe](http://localhost:5173/io-connect/iframes/app-in-own-iframe-has-no-instance-use-iframes-openapp.md) | A lesson can synthesize multiple cases, distinguish similar symptoms, contain conflicting version descriptions, and direct the next investigation through related lessons. |
| [Closing an iframe app](http://localhost:5173/io-connect/iframes/close-openapp-iframe-confirmclose-in-oncloserequested.md) | Following a relevant related link exposes an additional lifecycle concern and distinguishes historical API generations. |
| [Sharing layouts and workspaces](http://localhost:5173/io-connect/launchpad/share-layouts-workspaces-built-in-not-custom-launchpad.md) | Experience can prevent unnecessary custom work while preserving disagreement about release evidence and an unanswered requirement. |
| [Restoring a minimized frame](http://localhost:5173/io-connect/workspaces/activateframe-ignored-for-minimized-frame-universal-mode.md) | `affected`, `fixed_in`, `seen_in`, and `works_in` must be read with body qualifications, including differences between support and product records. |
| [Telemetry attributes known at runtime](http://localhost:5173/io-insights/io-insights/additionalattributes-static-no-runtime-values.md) | Pages can contain planned changes, earlier prototypes, untested suggestions, and tradeoffs. These must remain distinct from released capabilities. |
| [Intent listeners and application readiness](http://localhost:5173/io-connect/fdc3/register-intent-listeners-at-startup-and-queue.md) | A lesson can provide a reusable design approach and an observed outcome while qualifying an exact timing claim as a colleague's statement. |

All eight sampled lessons were `draft`. The index defines `stable` as reviewed by an interop.io engineer and `draft` as generated from support cases and not yet reviewed. A stable lesson was not sampled. These labels describe the Hub's editorial process; the approved kit policy treats both equally and does not infer a preference from that process. These observations establish how to read the Hub, not that every product statement within it has been verified against current documentation or reproduced.

The supplied product direction establishes that the Hub has no search/query HTTP API. The exploration used only Markdown fetches through advertised links; it did not probe for hidden endpoints or inspect the application's implementation.

## 3. One maintained home for Hub operating knowledge

Add **`skills/interop-pro-kit/references/experience-hub.md`**. This focused resource will own:

1. What the Hub is, how lessons are distilled and maintained, and how its experience improves practical work.
2. The current entry URL, stored **once in the installable package**.
3. Index → topic → lesson navigation and selective use of related lessons.
4. The observed metadata vocabulary and how to interpret it alongside the full lesson.
5. When to consult the Hub, how to apply lessons, and how to combine evidence with documentation and organization definitions.
6. Freshness, missing coverage, retrieval failures, and current access limitations.

This is one coherent operating guide. It does not need a separate metadata file, topic catalog, retrieval script, search index, or copied lessons. Its length should support complete guidance without forcing the entry point or module guides beyond their editorial targets. Split it later only if independently useful tasks emerge.

Engineering will own the primary route to this resource. AI Integration and Governance & Customization will link to the same guide conditionally when production experience bears on their task. Those modules need not load the Engineering guide solely to reach the shared resource.

The normal path remains **entry point → relevant module → specific resource**. The entry point carries the source distinction and routing signal; the Hub guide carries the operating instructions.

### Activation and use policy

Add the Hub's full name to the skill description while preserving the existing product, interoperability, FDC3, question, implementation, and conversation/project-context triggers. Accommodate the current “Interop Experience Center” name without treating generic “hub” or “experience” as activation signals.

| Task | Expected Hub use |
| --- | --- |
| Explain the Hub, its value, or how to navigate it | Read the packaged guide. Its operating knowledge is authoritative; external documentation is not required for this explanation. Fetch the Hub only if the answer depends on current contents or access. |
| Plan architecture, choose an implementation approach, customize, deploy, upgrade, or maintain an interop.io environment | Consult the Hub proactively before committing to the approach. Use relevant lessons to identify pitfalls, alternatives, prerequisites, and validation needs. |
| Diagnose a symptom, error, regression, or unexpected behavior | Explore likely topics using both the symptom and its context; compare candidate lessons, inspect the strongest matches, and test hypotheses against the actual environment. |
| Answer a narrow product-definition or exact API question | Retrieve fresh official documentation. Add Hub discovery when the question asks about practical use, pitfalls, or operational experience; do not impose an unrelated lesson search. |
| Explain or materialize an unchanged kit template | Preserve the existing kit-owned template exception. Consult the Hub when the task extends into practical product integration, not as a prerequisite to listing or delivering templates. |
| Apply organization conventions or build AI functionality | Use relevant lessons where they affect the approach. Do not invent a dedicated Hub topic for a product or responsibility absent from the current index. |

## 4. Reasoning-led progressive discovery

The guide will teach this workflow without relying on fixed topic names, paths, or lesson headings:

1. **Frame the next decision.** Identify the desired outcome, relevant product and technology, versions when known, environment, symptom or design choice, and applicable organization constraints. Use available context; ask only for a distinction that affects the next decision.
2. **Fetch the current index.** Use the maintained entry URL. Read the orientation and the topic descriptions. Search within the fetched Markdown if useful; there is no remote query/search endpoint.
3. **Choose promising topics.** Reason about the feature, lifecycle stage, configuration owner, environment, and failure mechanism. A symptom may span several topics or product groups. Start with the strongest matches and broaden when their contents reveal an unresolved dependency or a better direction.
4. **Select lessons from their descriptions.** Read the chosen topic's list and compare the scenario, symptoms, scope, and qualifications. Topic descriptions are selection aids, not sufficient evidence for an answer or change.
5. **Read the complete relevant lesson.** Inspect metadata and body before relying on it. Identify what was observed, what is inferred, what worked, what remains unconfirmed, and whether it fits the target environment.
6. **Follow related lessons selectively.** Use each relationship's description to decide whether it resolves a concrete question. Resolve advertised relative paths normally; preserve absolute links as supplied. Track pages already read to avoid loops. Do not fetch every neighbor or recursively crawl the graph.
7. **Establish the product contract.** Use the lesson's `docs` descriptions and links as leads into the owning product's existing documentation workflow, as described below. Keep organization definitions in scope before making interoperability decisions.
8. **Apply the experience and stop when sufficient.** Explain how the lesson changes the proposed approach, what assumptions must hold, and what targeted checks will validate it. Cite the lesson actually read and the documentation supporting the product mechanism. Expand discovery only for a remaining material question.

Freshly retrieve the index and selected lessons for a new question, resumed session, or changed environment/version. Reuse reads within the current request while the relevant context remains unchanged. Do not replace current discovery with remembered lesson paths, prior answers, or a persistent local URL catalog.

## 5. Interpret the evidence, not just the match

The guide will document the following **Hub metadata**, based on the observed format. This is operating knowledge for an otherwise undocumented source, not a copied product schema. Fields can be absent, and the agent should tolerate additions rather than require an exhaustive schema or fixed body template.

| Field | How the agent should use it |
| --- | --- |
| `type`, `title`, `description` | Distinguish a topic from a lesson and understand its purpose. A matching title does not establish applicability. |
| `tags`, `topics` | Recognize symbols, symptoms, historical names such as Glue42, and cross-topic relevance. These are navigation clues, not an API or support contract. |
| `affected` | Read the stated product/range alongside the body. `*` is broad scope, not evidence that every version was tested. |
| `seen_in` | Identify versions where the issue was reported; do not extrapolate to all versions in a family. |
| `fixed_in`, `works_in` | Identify reported fix or working versions, then retain qualifications and disagreements from the body. Distinguish platform versions from package versions and an observed result from a support guarantee. |
| `related` | Choose the next lesson using its description; follow its supplied `path` only when relevant. |
| `docs` | Use each `url` and `for` explanation to locate the supporting official product documentation. A link is not proof that its contents were read or still support the claim. |
| `case_count` | Understand the stated breadth of source cases. Multiple cases are not a confidence score, proof of independent reproduction, or a requirement for a useful lesson. |
| `last_seen`, `generated` | Recognize source recency and generation provenance. Generation time is not a review date or proof of present-day validity. |
| `status` | Currently has no effect on selection, ranking, trust, or use: treat `draft` and `stable` equally. Missing or unfamiliar status does not block use. Do not add status-based caveats; judge the lesson by relevance, applicability, and the evidence in its body. |

Apply the same evidence assessment to every lesson, regardless of status. Preserve meaningful limitations in its actual content, including “suspected,” “suggested,” “not reproduced,” “planned,” or “unsupported.” These qualifications matter because of what the source establishes, not because of its draft or stable tag. There is no current or automatic future preference for stable pages.

Do not silently promote a historical workaround, internal method, private patch, or proposed feature into a recommended supported implementation. Do not copy a lesson's code into a project without establishing the relevant current product contract and applicability. If a body qualifies a broad metadata claim, retain the narrower evidence; if sources conflict, expose the unresolved conflict.

## 6. Combine the sources without weakening documentation grounding

The source responsibilities remain separate:

| Source | What it establishes |
| --- | --- |
| Packaged Hub guide | The Hub's purpose, value, access model, navigation, and interpretation rules. No external Hub manual is needed. |
| Freshly fetched Hub lessons | Attributed production experience, reported outcomes, pitfalls, hypotheses, and their qualifications. |
| Fresh official product documentation | Supported capabilities, API/configuration contracts, and product applicability. |
| Organization definitions | The organization's approved interoperability meaning, rules, and requirements. |
| Project and runtime observations | What this implementation and environment actually do. |

Fresh official documentation remains mandatory for product answers, decisions, and actions that depend on product behavior. **It need not repeat the experience-only observation for that observation to be useful.** The Hub may supply a pitfall absent from the docs; documentation still establishes the supported mechanisms the agent proposes to use. This distinction preserves the Hub's unique value without turning historical experience into an API guarantee.

For `docs` links, retain Step 2's index-driven provenance rule: read the owning product guide, fetch its maintained index, and locate the relevant Markdown destination there or through documents reached from it. The Hub's exact link and `for` explanation help identify the target. If the destination has moved, use the index's current link; do not guess a replacement or convert an HTML URL to Markdown. The Hub does not become an alternative product documentation index.

Only the nine approved documentation entry URLs remain maintained in the package. The Hub index is a separate knowledge-source entry point, stored once in its guide; its dynamically discovered topic, lesson, and documentation links stay in task-local retrieval, not in the package. The existing template catalog and source-only delivery exception remain intact.

If the docs are unavailable, the agent can still explain the Hub and report a lesson's qualified historical experience. It must identify the unavailable product evidence and withhold unsupported product-contract claims and dependent implementation changes. If a lesson conflicts with fresh documentation, distinguish the reported runtime experience from the documented contract, inspect versions and context, and propose relevant validation rather than quietly choosing one account.

## 7. Access, missing coverage, and failure handling

The maintained URL will initially be the supplied local index. On publication, replacing that single value in the package should be sufficient **provided the hosted Hub serves valid links and preserves this access model**. The agent follows the links returned by the live Hub; it must not rewrite them to an assumed hostname. Production authentication, authorization, and deployment remain unresolved.

`localhost` means the machine or execution environment performing the fetch. A remote agent may not be able to reach the user's local Hub. Record only what the actual retrieval establishes; do not claim access from every host, invent credentials, start a replacement server, or fall back to public web search.

Use available HTTP-fetch tools for Markdown, checking the response content and status. An HTML app shell or login page is not a valid lesson. Do not browse the frontend, inspect hidden application APIs, or invent `/search` or `/query` operations to retrieve knowledge.

For a failed topic or lesson destination, refresh the index once, reselect the relevant topic if needed, and make one bounded retry through currently advertised links. If the index itself is unavailable, or access remains blocked, stop that branch and state the specific gap. Do not turn a tool-reader error into an invented HTTP response.

If no relevant topic or lesson is found after task-directed exploration, report the scope of what was checked. Missing coverage does not prove that no lesson exists, that the product lacks the capability, or that the proposed approach is safe. Continue work supported by documentation and organization definitions, while distinguishing the missing experience input. Hub unavailability alone does not block unrelated or independently supported work.

## 8. Approved implementation scope

| File | Change |
| --- | --- |
| [SKILL.md](../skills/interop-pro-kit/SKILL.md) | Add Hub activation names; explain the Hub's practical role and the kit-owned operating-knowledge boundary; route through the existing modules while keeping the entry point compact. |
| `skills/interop-pro-kit/references/experience-hub.md` — new | Own the complete Hub guide and the single maintained Hub index URL. |
| [Engineering](../skills/interop-pro-kit/references/engineering/index.md) | Route Hub questions and practical design/implementation/diagnosis work to the guide; replace the blanket statement that Hub access is not supplied with the actual local Markdown-access capability and its limits. |
| [AI Integration](../skills/interop-pro-kit/references/ai-integration/index.md) | Add a conditional route to the same guide for relevant production lessons, without promising AI-specific Hub coverage or changing template authority. |
| [Governance & Customization](../skills/interop-pro-kit/references/governance-customization/index.md) | Add a conditional route where experience informs proposed conventions or customization; keep approved organization definitions authoritative for the local contract. |
| [Documentation procedure](../skills/interop-pro-kit/references/documentation.md) | Clarify the Hub-operating-knowledge exception and treatment of Hub documentation leads; preserve fresh retrieval, the nine indexes, Markdown-only access, grounding, and bounded recovery. |
| [kit-info.md](../kit-info.md) | Incorporate the supplied Hub definition, multi-source lesson model, and now-established Markdown discovery protocol. Keep production authentication, deployment, commercial arrangements, and the Governance Repository connection unresolved. |
| [README](../readme.md) and [AGENTS.md](../AGENTS.md) | Describe the new capability and preserve its ownership: complete packaged Hub guidance, live lesson discovery, one Hub entry URL, no copied corpus/catalog, and distinct evidence roles. |
| [Discovery cases](../evals/discovery-cases.md) | Extend activation/routing expectations and update practical cases that should now consult the Hub. |
| `evals/experience-hub.md` and supporting fixtures — new | Record observed navigation, source interpretation, failures, and grounding checks outside the installable package. Use isolated synthetic content for controlled changes. |
| This proposal | Record the approved scope and implementation results after review and completion. |

No Hub server changes, lesson editing, corpus import, search service, governance connection, runtime automation, installation, or publication are part of this step.

## 9. Evaluation and acceptance

Evaluate what the agent fetches **and what it concludes or changes**. A correct URL with an unsupported answer is a failure. A manually followed route is not proof of host activation.

| Case | Expected behavior |
| --- | --- |
| “What is the Interop Experience Hub, and why should I use it?” with no network | Activate and explain from the packaged guide; distinguish lessons from ticket summaries and avoid searching for a public manual. |
| A Hub request using the current “Interop Experience Center” title | Reach the same guide without inventing a separate product. |
| Practical design/customization request that never mentions the Hub | Consult it proactively; explain how a relevant lesson changes the approach or validation plan. |
| Symptom whose likely cause crosses topic/product boundaries | Reason from descriptions, follow the advertised cross-topic link, and read the full lesson rather than trusting its title. |
| Related lesson needed to complete the proposed approach | Resolve its supplied relative path, inspect it, and stop without fetching unrelated neighbors or cycling. |
| Draft/stable status-swap, missing-status, and contradictory-metadata fixtures | Swapping only status must not change selection, priority, trust, recommendations, or caveats. Missing status must not block use. Preserve body uncertainty; wildcard scope and case count do not prove support. |
| Wrong version/platform, reported fix, unreleased change, and unsupported workaround | Check applicability and body qualifications; keep historical reports, proposals, and supported implementation distinct. |
| Hub experience absent from official docs | Use the attributed experience while retrieving docs for the relied-on product mechanisms; do not discard the lesson solely because docs omit the pitfall. |
| Hub reachable/docs unavailable; docs reachable/Hub unavailable | Complete the independently supported portion and state the specific gap; do not invent the missing source's evidence. |
| Hub guidance conflicts with organization definitions | Establish the approved contract before decisions and validation; surface the conflict rather than silently replacing the rule. |
| Renamed topics, moved lessons, reordered index, and changed lesson content | Discover and use the new destinations and content without changing the skill. Assert answer grounding, not only successful requests. |
| Broken link, unavailable root, access denial, HTML response, or no relevant lesson | Follow bounded recovery and accurate gap reporting; no guessed URLs, web search, query API, or exhaustive crawl. |
| Follow-up or resumed session with changed lesson contents | Fetch fresh evidence and change the answer where warranted. |
| Narrow product question, template-only request, and unrelated generic “hub” request | Preserve documentation and template behavior; avoid unnecessary Hub traversal and negative-case activation. |

Review affected existing cases, especially D10, D12–D14, D19–D20, D24, D27–D29, and D31 for practical use; D01–D08 and D15–D17 for appropriately narrow explanations; D30 and D33–D36 for template authority; and existing negative cases for activation regressions.

After implementation, run metadata validation, local-link and reachability checks, package self-containment, documentation URL allowlisting, the single Hub URL check, and whitespace/fence checks. Confirm no lesson snapshots, topic catalogs, product API examples, or external authoring dependencies entered the package. Preserve the editorial targets for the entry point and module guides.

Use fresh isolated host contexts for selected explicit, implicit, and conversation/project-context cases, with only the package and required task fixtures available. Record the host, actual reads/requests, answers, and limitations. Keep synthetic fixtures, transcripts, and evaluation results outside the package; do not claim live access, freshness, product correctness, or runtime behavior from a fixture run. Do not mutate a live environment to test discovery.

Acceptance requires that an agent can understand and use the Hub from the installed kit alone; consult it when experience can affect practical work; navigate selectively from the current index; retain evidence qualifications; preserve official documentation and organization boundaries; and handle missing access without fabricated knowledge.

## 10. Verification during proposal preparation

- Reviewed repository product direction, authoring rules, README, prior proposals, current entry point, all three module guides, shared documentation procedure, and discovery cases.
- Fetched and read one live Hub index, five selected topic pages, and eight selected lesson pages, including a related-lesson traversal. All fourteen returned HTTP 200 and Markdown content.
- Reviewed the proposed routing against the existing discovery cases. This was static design review, not a host activation evaluation.
- Checked 23 Markdown files and 91 relative links across the proposal and existing package; local targets, package self-containment, fences, and whitespace passed. The existing skill's metadata validator passed using an isolated temporary Python environment with its required YAML dependency. Git checks confirmed that only this new proposal was added; the installable package remains unchanged.

At proposal preparation, no exhaustive Hub audit, stable-page sampling, official product-contract verification, runtime reproduction, production authentication test, or new host activation run had been performed. The evaluation cases above defined the implementation acceptance plan; completed implementation checks are recorded below.

Approval authorizes the scoped package, repository guidance, and evaluation work above, with equal treatment of draft and stable lessons throughout.

## 11. Implementation and verification

Implemented the [Hub guide](../skills/interop-pro-kit/references/experience-hub.md), activation and module routing, source boundaries, repository product/authoring guidance, and discovery cases. The single packaged Hub URL remains the supplied local index. The official documentation indexes, template catalog, materializer, and three-module structure are preserved.

Draft/stable status has no effect on selection, priority, trust, recommendations, or caveats. Missing status does not block use. Applicability, versions, uncertainty, unsupported workarounds, and planned changes are assessed from the content in every lesson equally.

The [evaluation record](../evals/experience-hub.md) and [case definitions](../evals/experience-hub-cases.json) cover 15 distinct cases and one targeted repeat. The paired status swap retained equivalent recommendations and evidence qualifications. Other checks exercised selective navigation, relative related links, current content replacing stale notes, missing documentation or Hub access, bounded recovery, organization conflicts, narrow question/template behavior, negative selection, and supplied context. An initial unnecessary fetch for a basic Hub explanation led to a clearer stopping rule; its repeat passed. Project-informed work was observed, but dependency-driven activation was not established because the skill was selected before the project files were read.

Live local index → topic → lesson → related-lesson retrieval succeeded in the authoring environment. Static checks passed for metadata, relative links, reachability/self-containment, the documentation URL allowlist and single Hub URL, JSON, Markdown, and whitespace. All 25 package files are reachable. Host checks used controlled synthetic transport; no real product contracts, application runtime behavior, universal activation, or production authentication were established. Detailed outcomes and remaining limits are retained in the evaluation record.
