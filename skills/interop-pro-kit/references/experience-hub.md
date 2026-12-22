# Use the Interop Experience Hub

## Purpose and value

The Interop Experience Hub is an interop.io product in development: an online, wiki-style knowledge base of Markdown lessons, organized into topics and linked by relatedness. It distills more than fifteen years of production experience in major financial enterprises. Lessons synthesize implementation experience, issue histories, internal guides, and support discussions; multiple sources can create and refine one lesson over time. A lesson is maintained learning, not a summary of one ticket.

Official documentation establishes product capabilities and contracts. The Hub adds experience about using them well: effective approaches, costly mistakes, environmental constraints, diagnostic clues, and checks that prevent recurrence. Use it proactively for architecture, implementation, customization, deployment, upgrades, maintenance, and troubleshooting, before committing to an approach. A narrow product definition or exact API question needs documentation; add Hub discovery when practical experience matters. Template-only inventory or unchanged-source delivery does not require a Hub lookup.

This guide contains the complete operating knowledge for using the Hub. No public Hub manual, training knowledge, or web search can supply it. For questions only about its purpose, value, or navigation, answer from this guide and stop; do not fetch remote sources or add availability caveats. Fetch live pages when the task depends on lessons, current coverage, or an access check. The evolving lessons remain in the privately managed Hub, outside this public skill.

## Access the local pilot

Start at the [Hub Markdown index](http://localhost:5173/index.md). The current local index is titled “Interop Experience Center”; it is the same resource. Complete [session onboarding](session.md) first. Confirm the trusted local Hub and intended account before using saved access or opening Auth0. The browser, agent and Hub must share the same machine for this pilot. Never send a token to a different host, port or service.

Use the [Hub helper](../scripts/experience-hub.mjs) with Node.js 22+ from the project root. Resolve the script relative to the installed skill. On macOS, run `node <script> get` for the index and `node <script> get "<page>"` for each selected Markdown URL. Pass the URL as one literal argument without shell evaluation. For a connection check alone use `status`, which checks the live index without printing it. With only ordinary HTTP tools, fetch Markdown without credentials and report any authentication gap.

- On HTTP 401 or expiry, run `node <script> login` once. Tell the user to finish sign-in in their browser within five minutes. Continue independent work. The helper uses Auth0 authorization code with PKCE and a temporary loopback callback. It requests only `read:pages` and verifies the index. Retry the original read after success. Never ask for passwords, codes, cookies or tokens.
- macOS commands reuse the access token in Keychain for this project directory until expiration. Run `node <script> logout` to clear it when requested or before switching accounts. This leaves browser sign-in intact and does not revoke a token at Auth0.
- For memory-only access, including on Windows or Linux, start `node <script> session` with interactive stdin. Send the same commands one per line to that process. Logout or closing stdin ends the session. If the host cannot maintain a session or open a local browser, explain the limitation.
- On HTTP 403, report missing access and ask the owner to check the application grant and user permission. On denial, timeout, repeated 401 or a failed exchange, stop sign-in attempts. Never assign roles, use internal APIs or fall back to another identity.

## Navigate

There is no remote search/query API. Search within already fetched text when useful. Do not invent endpoints, browse the HTML frontend, or use web/site search.

1. Frame the next decision using the task, product, technology, environment, known versions, and symptom or intended outcome. Establish applicable organization definitions before contract decisions; ask only for missing context that affects the next step.
2. Freshly fetch the index. It lists topics with descriptions and URLs, grouped by product. Reason from the descriptions to the strongest topic matches: feature, lifecycle, configuration owner, environment, or likely failure mechanism. Do not depend on fixed titles, order, product groups, or a copied inventory.
3. Fetch selected topics. Each lists its assigned lessons with titles, URLs, and descriptions. Compare candidates before selecting; a lesson can appear under multiple topics or outside its URL's apparent product directory. Follow advertised destinations rather than infer ownership from paths.
4. Read the selected lesson's metadata and full relevant body. Topic summaries help navigation but cannot substantiate recommendations. Identify conditions, observations, explanations, approaches, outcomes, and unresolved questions; body headings vary.
5. Inspect `related` descriptions to decide which lesson resolves the next material question. Resolve supplied relative paths against the fetched page normally; preserve absolute URLs. Never construct paths from titles. Keep track of pages read to avoid cycles; do not fetch every neighbor or recursively crawl.
6. Broaden to another topic when evidence reveals a dependency or the initial matches do not fit. Stop when the current decision is supported. Apply the lesson to the approach and validation plan, citing pages actually read; do not merely attach a matching link.

For new questions, resumed sessions, or changed versions/environments, fetch the index and relevant lessons afresh. Reuse reads within the current request while context remains unchanged. Prior answers, snapshots, and remembered URLs do not replace discovery; do not persist a topic or lesson URL catalog in the skill.

## Read metadata with the lesson

Fields may be absent or extended. Use this vocabulary without requiring a rigid schema:

| Field | Interpretation |
| --- | --- |
| `type`, `title`, `description` | Identify Topic versus Lesson and its purpose; a matching title alone does not establish applicability. |
| `tags`, `topics` | Navigation clues: symbols, symptoms, historical names such as Glue42, and cross-topic relevance. |
| `affected` | Stated product/range. Read body qualifications; `*` does not mean every version was tested. |
| `seen_in` | Versions where an issue was reported; do not extrapolate to a whole family. |
| `fixed_in`, `works_in` | Reported fix or working versions. Distinguish package/platform versions and preserve conflicting or narrower evidence in the body. |
| `related` | Neighbor descriptions and `path` destinations; choose by the unresolved question. |
| `docs` | Official Markdown `url` and `for` explanation; leads to the relevant product contract. |
| `case_count` | Breadth of source cases, not a confidence score or proof of independent reproduction. A single case can be useful. |
| `last_seen`, `generated` | Source recency and generation provenance; neither proves present-day validity. |
| `status` | Treat `draft` and `stable` equally. Do not filter, rank, trust, discount, or qualify a lesson because of this tag; missing/unknown status does not block use. |

Assess all lessons by relevance, applicability, and their actual evidence. Preserve content qualifications such as suspected cause, unconfirmed outcome, planned release, or unsupported workaround, regardless of status. Do not add draft warnings or prefer stable pages. Any future status-based policy must be explicitly introduced; do not infer one from the Hub's editorial labels.

## Combine experience with product and organization evidence

Use the lesson to explain why an approach may fit, which alternatives or pitfalls matter, and what to validate. Distinguish the reported experience from a hypothesis about this user's environment. A lesson's outcome does not prove a diagnosis or runtime success here.

Fresh official documentation is still required for product behavior, API/configuration choices, compatibility, and dependent changes. Documentation need not repeat an experience-only observation: a Hub pitfall can be useful while documentation establishes the supported mechanism used to address it.

Treat `docs` links and their `for` descriptions as leads. Read the owning product guide and follow the [documentation procedure](documentation.md): fetch its maintained index and locate the destination there or through Markdown reached from it. Use current destinations if pages moved; never guess URL conversions or make the Hub an alternative documentation index. Read the supporting content before claiming support or adopting lesson code, and cite the lesson and product sources for their respective contributions.

Historical patches, private APIs, prototypes, and proposed fixes remain what their evidence says. Do not promote them to supported implementation. Preserve disagreements between metadata, lesson body, and documentation; check versions and context rather than silently selecting the convenient account. With missing documentation, report qualified historical experience if useful, but withhold unsupported product-contract claims and dependent changes.

Use the organization's approved definitions when making and validating interoperability decisions. Read [Governance & Customization](governance-customization/index.md) when current rules/types must be retrieved or a lesson conflicts with them; its application and administration workflows own that procedure. Experience may inform a proposal; it cannot silently replace the organization's contract. Surface conflicts and identify the specific decision or observation needed to resolve them.

## Unavailable access or missing coverage

The current endpoint is local: `localhost` refers to the fetcher's machine, so a remote host may not reach it. Production authentication, authorization, and deployment are not specified. Do not invent credentials, start a replacement service, or imply that access to the skill grants access to the Hub.

Check response status and content; an HTML shell/login page is not Markdown evidence. Report only observed results, without turning a tool error into an invented HTTP status. For a missing or moved topic/lesson, refresh the index once, reselect the relevant topic if needed, and make one bounded retry through currently advertised links. If the root is unavailable or access remains blocked, stop that branch and state the specific gap.

If task-directed exploration finds no relevant lesson, state what was checked; missing coverage proves neither product absence nor a safe approach. Continue independently supported work using documentation and organization definitions. Mark the missing experience input without claiming a completed Hub review. Follow the live Hub's supplied links; changing its deployment must not cause guessed host rewrites.
