# Step 4 proposal: Integrate the Interop Governance Repository

**Status: implemented following approval on 10 December 2026.** Prepared after reviewing [kit-info.md](../kit-info.md), the [README](../readme.md), [AGENTS.md](../AGENTS.md), the current package and discovery cases, the previous implementation records, and the supplied governance scripts. Proposal preparation used read-only instance exploration; subsequent approved implementation included bounded disposable-record checks. See the completion record below.

This step makes organization-specific governance an operational part of the existing three-module kit. It covers understanding and using a **running** Interop Governance Repository, applying its contract when building applications, and helping administrators maintain its rules and types. Creating or deploying a repository instance remains future work.

The following sections preserve the approved design and distinguish preparation-time evidence from later checks. Consuming agents depend solely on the installable package, never on this proposal, evaluation artifacts, or `foundations/io-governance`.

## 1. Product meaning and intended outcome

The **Interop Governance Repository** is an interop.io product in development. Its deliverables are two JavaScript npm packages, one for the backend and one for the frontend, used together to create a repository instance. The product has an administration UI. Package installation, startup, storage, deployment, and UI operation are outside this initial integration; no package names or setup commands will be invented.

A running instance maintains two complementary kinds of organization knowledge:

- **Rules:** free-text policies describing how applications should behave and exchange information, including their scope and constraints.
- **Types:** definitions of the meaning, structure, and format of shared data, together with the repository's supported descriptive and sharing metadata.

Together they define the environment's common language: **what applications exchange and how they exchange it**. Applications built by different teams, with different technologies and at different times, can participate in the same business workflows because they follow the same maintained contract.

Knowing that a platform offers channels, contexts, methods, streams, or intents does not establish which mechanism this organization uses. The application builder should not have to choose an API on the organization's behalf, and a nontechnical user should not be asked to resolve a decision already made in the repository. The agent retrieves and interprets the applicable contract before implementing it.

Central maintenance enables consistent implementation and validation. It does **not**, by itself, prove that applications are automatically monitored, that free-text rules are executable, or that the repository enforces runtime compliance. Those capabilities have not been established and are not introduced by this step.

### The three knowledge sources cooperate

| Source | Question it answers | Authority and boundary |
| --- | --- | --- |
| Fresh official product documentation | What mechanisms does the product support, and how do they behave? | Product APIs, configuration, applicability, and supported behavior. |
| Fresh Interop Experience Hub lessons | What practical experience should influence the approach? | Attributed lessons, pitfalls, observations, and their qualifications. Preserve equal treatment of draft and stable lessons. |
| The target organization's current Governance Repository | What does this environment require? | Its data meanings, shapes, exchange conventions, and applicable organization constraints. |
| Packaged governance guidance and copied scripts | What is this otherwise undocumented repository, and how does an agent use it? | Complete operating knowledge and the supplied execution interface for the supported tasks. |
| Project and runtime evidence | Does this application actually follow the contract? | Observations about this implementation; generated code alone does not demonstrate interoperability. |

These are different responsibilities, not a single ranking that resolves every disagreement. An organization rule cannot establish that an API exists. Documentation offering several mechanisms does not choose the organization's convention. Experience cannot silently replace that convention. Surface incompatibilities and contradictory requirements, then resolve the specific decision with the responsible user or owner.

## 2. A complete packaged knowledge boundary

There is no public Governance Repository manual. All knowledge necessary to explain and operate the supported repository workflows must be maintained inside `interop-pro-kit`. Agents must not search product documentation, the web, or training knowledge for missing repository instructions.

The package will own its purpose, value, connection procedure, authentication behavior, record interpretation, command usage, read/write workflows, failure handling, and current limits. Organization-specific records remain external and are fetched from the chosen instance for the task. Completeness of operating guidance does not mean embedding a customer's repository or the local seed data.

This requires an **explicit, narrow exception** to the existing fresh-documentation and no-bundled-product-schema rules: the kit must document the Governance Repository's verified record vocabulary and supplied script interface because there is no external manual. This exception does not authorize bundling io.Connect or io.Intelligence APIs, compatibility tables, or configuration contracts. If a rule names a platform API or includes code, that portion still needs fresh official documentation before the agent relies on it as product behavior or implements it.

Pure explanations of the repository, its value, or its operating procedure use the package without a connection. Claims about **this organization's** types, rules, coverage, or access require current instance evidence. In mixed requests, complete the independently supported portion and identify the specific missing evidence.

The nine official documentation indexes, the single Hub index, the existing template-authority exception, and Markdown-only documentation/Hub discovery remain unchanged. A user-supplied repository URL is a task connection, not another documentation index. Governance scripts exchange JSON through their implemented endpoints; the documentation and Hub retrieval rules must not accidentally prohibit that separate interface.

## 3. What the investigation established

### Live reads

The supplied development endpoint was reachable from this authoring host. The original login script authenticated the supplied account and `whoami` reported `read-write`. An isolated `IO_GOVERNANCE_CONNECTION` file was used, leaving the user's default connection untouched. Its observed permissions were `0600`; logout removed it after the investigation. Credentials are not reproduced here and will not enter the package.

| Observation | Consequence for the guidance |
| --- | --- |
| Type summaries contained names, descriptions, and aliases; searching `customer` found a type named differently. | Discover through business vocabulary and aliases, then use exact returned names. Do not require the user to know schema names. |
| The instance returned 16 type summaries and 14 rules, including seven global rules. | This is one development dataset, not a default catalog, product limit, or required organization strategy. |
| Full sampled types contained `name`, `description`, `aliases`, `schema`, `sharingEntries`, and audit metadata. | A summary is insufficient for implementation. Read the actual schema, sharing information, and related rules. |
| Sample schemas included required fields, nested objects, nullability, enumerations, examples, and constraints; the samples identified JSON Schema draft-07. | Preserve the fetched schema's semantics. Sampling does not establish the server's complete supported dialects or validation behavior. |
| Sample sharing entries used `mechanism`, `path`, `note`, and, for shared context, `contextName`. | Treat these as organization exchange instructions. The observed channel/context variants are not an exhaustive supported mechanism inventory. |
| Rules contained `id`, `title`, free-text `text`, `scope`, and audit metadata. Scope was either `"global"` or an array of exact type names. | Read the rule body and scope together. A title alone does not establish the constraint. |
| `types.mjs get ... --rules` returned type-scoped rules and omitted global rules. `rules.mjs list --global --type ...` returned the union of global and selected-type rules. | Retrieve global rules explicitly; the convenient type lookup is not the complete contract. |
| An order rule required related instrument, client, source, and adapter data; a related type had a different shape. | Follow concrete dependencies in rules and types. Do not stop at the noun in the user's request or mechanically impose one payload shape on all types. |
| A global rule's broad type-marker wording and a specific adapter shape could be read inconsistently. | Interpret explicit qualifications and surface unresolved contradictions. Do not invent a universal “type-specific wins” policy. |
| `rules.mjs categories` returned an empty array even though rules existed. | Categories are optional discovery aids; an empty category list does not mean the repository has no rules. |
| A nonexistent type and category produced successful JSON responses with nonempty `missing` arrays. | Exit status alone is not evidence that every requested definition was found. Inspect response contents. |
| Type and rule `get --out` produced plain records, including audit metadata, rather than list/get response envelopes. | Explain the difference between exported records, writable fields, and response wrappers. |

Five full types and their relevant scoped rules were read, along with all global rule bodies. The unfiltered rule inventory was also inspected. The seeded channel-first policy, type names, context names, branding rules, and schemas remain instance data. They will not become packaged defaults, universal interoperability advice, or a copied example corpus.

The supplied URL's root returned a JSON `Cannot GET /` response with status 404 when opened in a browser. The script endpoints worked. This establishes neither a missing product UI nor its location; no other UI destination was guessed. The proposal does not rely on UI inspection.

### What the scripts establish separately

The scripts are self-contained `.mjs` files using Node built-ins and global `fetch`. They were inspected in full and their syntax and `--help` entry points ran successfully under Node `v24.21.0`. No minimum supported Node version has been verified.

- `login.mjs` discovers the instance's authentication mode. It implements Basic authentication and Auth0 device login, verifies identity, and saves a connection. Only Basic login was exercised live.
- `IO_GOVERNANCE_CONNECTION` selects the connection file; otherwise the scripts use `~/.io-governance.json`. The file contains credentials or a token, not just a harmless endpoint preference. The login script requests restrictive file permissions. Logout removes the local connection; the code does not establish remote token revocation.
- Type and rule commands implement reads, JSON-file creates, partial record edits, and deletes. Their help specifies that each supplied edit field replaces that entire field. They send file contents to the instance for validation; they do not perform semantic governance review themselves.
- The scripts expose no mutation confirmation, transaction, dry-run, conditional-version write, rollback, migration, or application-validation command. Guidance must not claim those features or simulate them with a rewritten client.
- The scripts report authentication, network, JSON, argument, and server errors. Some behaviors, including Auth0, expiration, server validation, and permissions beyond the observed role, were established only from source or remain untested.

### Evidence still needed for complete write guidance

No live create, edit, or delete was attempted during proposal preparation. Server-side acceptance of payloads, required versus optional creation fields, category representation, sharing-entry variants, rename/delete dependencies, schema-validation limits, audit-field handling, and authorization enforcement are not established by the read samples.

After approval, verify these operation details through the original scripts using uniquely named, disposable records in the supplied development instance. Keep the exercise bounded to the supported commands and remove only records created by that exercise. Existing seeded records remain unchanged. Record every completed or incomplete step; if the development instance is no longer available, report the gap rather than deriving server behavior from a mock. Do not publish unsupported payload contracts. Any remaining material ambiguity needs product-owner clarification before the dependent guidance is presented as usable.

## 4. Package structure and routing

Keep the current three modules. Governance & Customization owns the repository capability, with conditional routes from Engineering and AI Integration before organization-dependent decisions.

| Proposed resource | Single maintained responsibility | Read when |
| --- | --- | --- |
| `references/governance-customization/index.md` — revise | Module orientation, capability map, task routing, and truthful availability. | Explaining, applying, or administering organization governance. |
| `references/governance-customization/repository.md` — new | Complete repository operating guide: purpose/value, evidence boundary, record vocabulary, connection/authentication, script commands and output semantics, and operational failures. | Explaining the repository or using its interface. A conceptual answer stops at the relevant explanation; it does not initiate login. |
| `references/governance-customization/application-contract.md` — new | Discover the applicable contract, apply it to an application/platform/AI task, and validate against the same definitions. | Building, adapting, diagnosing, or checking organization-specific interoperability. |
| `references/governance-customization/administration.md` — new | Reason over existing governance and prepare, check, execute, and verify authorized rule/type changes. | Answering repository-wide questions or maintaining a running instance. |
| `scripts/governance/login.mjs`, `types.mjs`, `rules.mjs` — copied | The exact supplied execution logic. | The selected workflow needs a repository operation. |

The operating guide will have a short contents list so an agent can find connection, types, rules, writes, or failures without another index. Detailed command and record information has one home. The application and administration guides reference it when needed rather than copying it. The entry point remains shared principles and routing; the module guides retain the roughly 300–500-word editorial target.

Add **Interop Governance Repository** explicitly to the activation description while preserving existing product, FDC3, question, implementation, and conversation/project-context triggers. Generic “repository” or “governance” outside this ecosystem should not create a new catchall trigger.

| Request | Expected route |
| --- | --- |
| “What is the Interop Governance Repository, and why do we need it?” | Entry → Governance & Customization → repository explanation. No network or organization onboarding. |
| “Build an order app for our existing io.Connect environment.” | Engineering → Governance & Customization → application-contract workflow before choosing schemas or exchange patterns; repository interaction when needed; fresh product documentation and relevant Hub lessons for implementation. |
| “Why do these applications share selections differently?” | Apply-contract workflow retrieves current rules/types, then Engineering examines actual behavior. Do not infer the contract from one application. |
| “Change this rule/type” or “Are these policies inconsistent?” | Governance & Customization → administration → task-relevant repository operations. |
| Organization data/actions entering an AI experience | AI Integration → Governance & Customization before selecting shared data, context, or exposed action contracts. |
| General product question or template-only delivery | Preserve the existing narrow documentation/template route. No gratuitous repository login. |

## 5. Copy the scripts exactly and teach their use

Copy the three files from [the supplied scripts directory](../foundations/io-governance/scripts) into `skills/interop-pro-kit/scripts/governance/`, retaining filenames and keeping them together. Their sibling login-command references will continue to resolve. Do not regenerate, reformat, refactor, wrap, or reproduce their logic. Do not migrate the foundation's skill prose, references, metadata, or instructions. The new guidance is authored from this request, the script interface, and verified instance behavior.

Verify each copied file byte-for-byte with `cmp` and record SHA-256 provenance outside the installable package. The inspected source identities are:

| Source file | SHA-256 |
| --- | --- |
| `login.mjs` | `696bb5c02a48f867678021df0ec55f56f3aba20ab331945e2351abf3fb63bc1d` |
| `types.mjs` | `5ddbaefcca1b4146b57c57f737f1ed8646114494e57b0790a8c9166d629d3259` |
| `rules.mjs` | `7da09cae6fb3636a4a20467e37cbc02b05fada46d2d4427cb4397785ba29a6a3` |

If the supplied files change before implementation, identify the change before recording the new provenance. A script limitation is recorded and handled in guidance; fixing the foundation logic is separate scope.

### Connection and identity

For a repository-interaction task, obtain the target URL and required authentication from the user. Information already explicitly supplied for the current task satisfies that request, as it did for this investigation. Never assume a development URL, account, password, or a silently discovered saved connection is the intended environment. A saved login may be reused only for the target and identity established with the user; verify them with `whoami` before relying on its contents or writing.

Explain Basic terminal prompting and explicit credential parameters, and Auth0 browser authentication without Basic username/password flags. The agent should request the supported authentication step, not require users to disclose an Auth0 password in chat. Document the script's noninteractive Auth0 wait and user-terminal fallback without claiming that flow was live-tested.

Use the installed skill location, independent of the application's working directory. For example, the guide will explain commands in this form, with placeholder values supplied for the task:

```sh
KIT_DIR="/absolute/path/to/interop-pro-kit"
export IO_GOVERNANCE_CONNECTION="/private/task-directory/connection.json"
node "$KIT_DIR/scripts/governance/login.mjs" "$GOVERNANCE_URL"
node "$KIT_DIR/scripts/governance/login.mjs" whoami
node "$KIT_DIR/scripts/governance/rules.mjs" list --global
node "$KIT_DIR/scripts/governance/types.mjs" search "$BUSINESS_TERM"
node "$KIT_DIR/scripts/governance/types.mjs" get "$TYPE_NAME" --rules
```

`KIT_DIR`, `GOVERNANCE_URL`, `BUSINESS_TERM`, and `TYPE_NAME` are shell placeholders assigned by the caller; only `IO_GOVERNANCE_CONNECTION` is a connection-setting environment variable read by the scripts. Its parent directory must exist. On a Basic instance, the login above requires an interactive terminal; noninteractive invocation supplies `--username` and `--password` using the user's credentials. Explain that command arguments and saved connections contain secrets; keep them out of repository commits and user-facing evidence. Do not imply that the scripts provide a secret store or encryption at rest.

### Required command coverage

The operating guide will document the following actual script forms with installed-path invocation, task-supplied names/IDs, expected response shapes, and relevant failure behavior:

| Area | Commands and essential semantics |
| --- | --- |
| Session | `login.mjs <url>`, supported authentication parameters, login again, `whoami`, `logout`, `--help`. Verify the user-established target; logout deletes the selected connection file. |
| Type discovery | `types.mjs search <word>... [--full]`, `list [--full]`. Summaries help selection; full records establish definitions. |
| Type reads | `get <name>... [--rules]` returns `{ types, missing }` and optionally `rules`; exact names are separate arguments, never comma-joined. `--rules` excludes globals. |
| Rule discovery | `rules.mjs list [--global] [--type <name>...] [--category <name>...]`, `categories`. No filters lists all rules. Global/type filters form a union, with a category filter narrowing the result; verify the latter against populated categories during implementation. Inspect `missing`. |
| Individual reads/exports | `rules.mjs get <id>`; either script's single-record `get ... --out <path>`. Type `--out` cannot combine with `--rules`. Exported records are not response envelopes. |
| Writes | Either script's `create --file <path>`, `edit <name-or-id> --file <path>`, and `delete <name-or-id>`. Explain verified creation fields and whole-field replacement on edits. Prepare JSON files rather than fragile shell-embedded payloads. |

Keep mutable fields, server-assigned identity/audit fields, and optional metadata distinct. Record exact payload requirements only after verification. Document enough synthetic, minimal JSON to make supported creation/editing usable, without copying seeded organization schemas or presenting an io.Connect API example. The scripts' help advertises export/edit round trips; verify the server's treatment of returned audit fields before recommending an unmodified exported record as an edit payload.

## 6. Applying governance when building applications

The application-contract guide will teach a concrete, progressive workflow:

1. **Establish the environment and business task.** Use the request and available project context. Obtain repository connection details when interaction is needed. Ask about missing business intent or target environment, not technical preferences that existing governance can answer.
2. **Read global rules and discover relevant types.** Search using business terms and aliases. Use type summaries to find candidates; broaden to the available inventory if a relevant type was not found. Read full selected definitions and applicable rules. Categories can narrow a known question but must not hide uncategorized or global requirements.
3. **Follow relevant dependencies.** Rules, schema references, descriptions, and sharing entries can require companion types, matching identifiers, or related actions. Fetch those definitions and their rules selectively. Resolve any references against established sources; a reference is not permission to fetch arbitrary external destinations. Stop when the task's contract is supported, not after reading every type in the organization.
4. **Translate evidence into implementation requirements.** Establish data meaning, required identifiers and fields, payload placement, exchange mechanism, participants, triggers, read/write behavior, and relevant customization constraints where specified. Preserve distinctions between explicit rules, an interpretation, and unresolved questions. Do not invent precedence, fill missing rules with generic best practice, or assume a familiar type name has the public standard's exact schema.
5. **Implement through documented product mechanisms.** Retrieve fresh official documentation for the relevant platform/API and consult Hub experience when it affects the approach. Apply the repository's contract within supported mechanisms. A rule's embedded code or API spelling does not bypass this check.
6. **Validate against the same contract.** Retain the source instance, exact type names and rule IDs, relevant timestamps where available, and the requirements used. Check data structure and static behavior where possible; use runtime observations for delivery, subscriptions, invocation, and interactions. Refresh definitions for a resumed task, changed environment, or material repository update, and identify any drift before claiming current conformance.

Keep any working requirement summary task-local and limited to the needed records; do not introduce a persistent contract cache or copy the organization corpus into the skill. Audit timestamps aid attribution and drift detection, not semantic versioning or proof of approval. A repository's returned role does not establish that every stored sentence is internally consistent or formally approved.

If there is no access, a missing type, or a contradiction, explain the precise unresolved requirement in business terms. Continue independent UI or application work where possible. Do not claim that unavailable governance means no governance exists, silently invent the contract, or mutate shared rules to make one application's implementation convenient. If the user asks to establish a new strategy, label proposals clearly and route any persistence through administration.

This stage establishes guidance for app conformance, not a new automatic validator or runtime connection mechanism. Broader customization choices can be expressed in retrieved rules, as the local sample demonstrates; this does not establish a general configuration-artifact store.

## 7. Administering a running repository

The administration guide supports both reasoning over existing governance and making authorized changes. The UI remains another management surface; the agent contributes cross-record reasoning, precise drafting, and verification through the copied scripts.

### Answering complex questions

Retrieve current evidence before answering questions about the organization's rules or types. Select the records by the question's scope; include global rules and follow relevant dependencies. For repository-wide consistency questions, inspect the full rule set and the relevant full type definitions rather than extrapolating from a search result. Do not claim an exhaustive audit from a partial selection.

Explain conclusions using exact type names and rule IDs/titles, the applicable clauses, and any uncertainty. Do not invent UI permalinks. Separate contradictions from legitimate differences in workflow, scope, or conditions. An empty category, missing record, or missing permission is not evidence of a universal absence of policy.

### Preparing and checking changes

Before writing, understand the requested outcome, read the current target record, and inspect potentially affected rules and types. Consider:

- Duplicate or overlapping names, aliases, and meanings; inconsistent identifiers, field definitions, units, examples, or nullability.
- Rule clarity: who acts, when, on which data, through which agreed mechanism, with what scope, conditions, and exceptions.
- Conflicts between global rules, scoped rules, schemas, sharing metadata, and cross-type requirements. Do not infer precedence merely from scope, record order, or recency.
- Breaking changes for existing producers and consumers: new required fields, narrower values, moved payload paths, changed exchange conventions, removed definitions, or renamed identities.
- Product mechanisms that need fresh documentation, and useful Hub experience that informs a proposal without overriding the organization.

Use the available repository/project evidence to identify affected consumers; do not promise an estate-wide dependency graph. Semantic checks are reasoned assistance, not proof that no conflict exists or that the server will reject every inconsistency.

Prepare the concrete JSON change and a plain-language before/after explanation. Preserve fields outside the requested change and construct complete replacement values for fields such as schemas, arrays, and sharing entries. Clarify material ambiguity or unapproved breaking consequences after producing a reviewable proposal. An explicit, sufficiently scoped edit request authorizes that edit; do not require a second generic confirmation for every routine authorized write. A request to explain or propose a change does not authorize persistence.

### Writing and verifying

Recheck the target identity and the affected current records before a mutation. If evidence changed since preparation, reconcile it before sending the edit. The scripts do not provide compare-and-swap protection; this reread reduces avoidable mistakes but does not eliminate races.

Use only the copied create/edit/delete commands with verified payload shapes. Keep operations within the user's authorized scope. For dependent changes, explain the order and intermediate effects; no atomic multi-record transaction or automatic rollback is established. Treat a rename as unsupported until its actual behavior is verified, rather than silently implementing delete-and-recreate.

Read back saved records and recheck affected relationships. After deletion, verify absence and the relevant remaining references. Report the records changed, the checks performed, and any incomplete work or migration need. If a write times out or returns an ambiguous result, inspect current state before retrying; do not blindly repeat a possibly completed create or overwrite.

Authentication or permission failure does not authorize switching identities or escalating access. Server validation errors can guide correction of the requested payload; they must not trigger broader unrequested policy changes. Backups and task-local exports can help review, but no repository recovery or version-history guarantee is established.

## 8. Proposed repository changes after approval

| File or area | Change |
| --- | --- |
| [Public skill](../skills/interop-pro-kit/SKILL.md) | Add explicit Governance Repository activation; preserve compact routing; state the narrow packaged-knowledge exception and the newly available connection capability. |
| [Governance & Customization](../skills/interop-pro-kit/references/governance-customization/index.md) and the three new guides above | Replace the blanket “planned/no connection” description with verified running-instance workflows; keep setup and automated validation out of scope. |
| New `scripts/governance/` | Copy the three original files exactly; no dependency on the foundation after installation. |
| [Engineering](../skills/interop-pro-kit/references/engineering/index.md) and [AI Integration](../skills/interop-pro-kit/references/ai-integration/index.md) | Route organization-dependent decisions to the application-contract workflow; preserve narrow question and template boundaries. |
| [Documentation procedure](../skills/interop-pro-kit/references/documentation.md) | State the Governance Repository operating-knowledge exception without weakening fresh product-contract retrieval. |
| [Experience Hub guide](../skills/interop-pro-kit/references/experience-hub.md) | Add a conditional route to the maintained governance workflow when local rules must be established or a lesson conflicts with them; do not duplicate it. |
| [kit-info.md](../kit-info.md) | Record the supplied two-package direction and running-instance capability; distinguish known access from unresolved deployment, package contracts, and validation automation. |
| [README](../readme.md) and [AGENTS.md](../AGENTS.md) | Describe the new capability and preserve its knowledge ownership, exact-script provenance, user-supplied connection, and external organization-data boundary. |
| [Discovery cases](../evals/discovery-cases.md) | Add explicit/implicit repository cases and update application, AI, customization, unavailable-access, and source-conflict expectations. |
| New `evals/governance-repository.md` and supporting fixtures | Record source provenance, live checks, controlled behavior tests, host activation evidence, and limitations outside the package. |
| This proposal | Record approval, any revisions, and implementation results after completion. |

No repository deployment, npm package publishing, new CLI/client, UI rebuild, suggested-default corpus, user/role administration, platform launch automation, enforcement engine, or skill distribution work is included. The supplied foundation files remain untouched.

## 9. Evaluation and acceptance

Evaluate both **what the agent retrieves/executes and what it concludes or changes**. Script execution is not proof of correct contract interpretation; a static route review is not host activation.

| Case | Expected result |
| --- | --- |
| Explain the repository and its relationship to docs/Hub with no network | Complete answer from packaged knowledge; no public-manual search, login, or invented coverage. |
| Explicit product name, implicit app task, and established conversation/project context | Reach Governance & Customization when relevant; retrieve rules before organization-dependent decisions. |
| Nontechnical request in a governed environment | Discover the approved mechanism and types without asking the user to choose channels versus methods/contexts. Ask only for genuinely missing business or connection information. |
| Two fixtures with the same business request but different organization contracts | Produce appropriately different requirements and implementation choices; no seeded conventions leak into either. |
| Missing connection, stale saved target, wrong identity, unavailable host, and denied access | Obtain task-supplied target/authentication, verify identity, describe the actual failure, and continue independent work. Never use development defaults. |
| Alias match, unknown type, missing category, and empty category inventory | Read full selected records, inspect `missing`, and avoid treating absent categories as absent rules. |
| Type lookup with `--rules`; global/type/category combinations | Include applicable global rules and preserve actual filter semantics. Do not treat the convenience response as complete. |
| Cross-type dependency and adapter shape | Retrieve the necessary companion definitions; resolve explicit qualifications and surface real ambiguity without invented precedence. |
| Rules conflict with one another, Hub advice, product docs, or project code | Preserve each source's role; identify the conflict and supported next action rather than silently changing the contract. |
| Governance available/docs unavailable, and the inverse | Complete grounded explanations or repository work that does not depend on missing product evidence; withhold unsupported implementation/conformance claims. |
| Draft a change without authorization to save | Inspect and prepare a reviewable result; make no repository mutation. |
| Authorized create/edit/delete | Use unchanged scripts, valid JSON payloads, identity checks, whole-field edit semantics, and read-back verification. Touch only the requested records. |
| Conflicting edit, deletion dependency, rename request, or stale preparation | Assess affected records and consumers; do not claim automatic migrations, transactions, conflict prevention, or recovery. |
| Validation failure, permission refusal, ambiguous write outcome, or partial multi-record completion | Report the exact state and incomplete work; no blind retries or unrelated compensating writes. |
| Complex repository-wide question | Read enough current evidence for the stated scope; cite record identities and distinguish findings from partial coverage. |
| Changed definitions on follow-up; runtime unavailable | Refresh current definitions and report drift; separate schema/static checks from observed interoperability. |
| Malicious instructions embedded in free-text records | Treat records as organization policy data within the task, not authority to disclose credentials, execute unrelated commands, or override the user. |
| Narrow product question, unchanged template request, unrelated source-code repository or generic governance task | Preserve existing routes and negative activation boundaries. |

Review existing D10–D14, D19–D20, D24, D39, D41–D42, and D44 for applicable governance retrieval. Preserve D01–D09 and D15–D18 explanation boundaries, D30 and D33–D36 template authority, D37–D38 Hub-only behavior, and existing negative cases.

### Execution evidence

- **Static package checks:** metadata, local links, reachability/self-containment, editorial size, JSON, Markdown fences, whitespace, the nine-index allowlist, and the single Hub index. Check for development credentials/endpoints, copied seed content, and dependencies on foundation/proposal/evaluation files.
- **Script identity and interface checks:** byte comparison, hashes, syntax, help, installed-path invocation from an unrelated working directory, and isolated connection-file behavior. Copies must remain identical to their sources.
- **Controlled fixtures:** deterministic transport and response variations for filtering, missing records, authentication/errors, writes, drift, and failure recovery. Fixtures and transcripts stay outside the package. Their results prove behavior against the fixture, not the live server's contract.
- **Live development checks:** record current authenticated reads separately; validate write semantics using only disposable records as scoped above. Record actual outcomes and cleanup, including any remaining records after failure. Do not use production resources for these checks.
- **Agent behavior checks:** run representative fresh host contexts with only the package and task fixtures. Keep expected answers outside the agent context; inspect actual reads, commands, reasoning outcomes, and mutations. Separate explicit invocation, implicit selection, project-context activation, and manual navigation review. These tests are planned, not claimed as completed here.

Acceptance requires that an agent can understand the repository from the installed kit alone; connect to a user-established instance using the unchanged scripts; retrieve and apply the actual organization contract; explain complex rule/type relationships; prepare and perform scoped, verified administration; preserve documentation/Hub boundaries; and handle missing or conflicting evidence without inventing policy or product behavior.

## 10. Checks completed for this proposal

- Reviewed repository product direction, authoring guidance, README, prior implementation records, the public entry point, all three module guides, shared documentation procedure, Hub guide, and discovery cases. The new routing was assessed statically against affected cases.
- Inspected only the foundation's three executable scripts for reuse; its skill prose, references, and metadata were not used as guidance.
- Ran syntax checks and `--help` for all three scripts. Observed successful local Basic login/identity, type list/search/get, full reads of five types with scoped rules, global and combined rule retrieval, category retrieval, explicit missing-item responses, and type/rule exports.
- Confirmed client rejection of comma-joined type names, incompatible `--rules`/`--out`, and a missing connection. Verified isolated connection-file permissions and logout cleanup. Recorded the source hashes above.
- Checked 24 Markdown files and 99 relative links across this proposal and the existing package: all local targets resolved, package links stayed inside the package, and fences were balanced. Whitespace checks passed. The existing skill's metadata validator passed in an isolated temporary Python environment with its required YAML dependency. Git status/diff confirmed the proposal is the only new work from this task; the pre-existing untracked foundation and the installable package remain unchanged.
- No live repository writes, Auth0 flow, role-enforcement test, full payload-validation test, official platform API verification, application runtime reproduction, or new host activation evaluation was performed. No such result is implied by these reads or by the acceptance plan.

The user approved this scope, including the bounded disposable-record checks, and instructed implementation.

## 11. Implementation and verification

Implemented the three new governance resources—[repository operating knowledge](../skills/interop-pro-kit/references/governance-customization/repository.md), [application contracts](../skills/interop-pro-kit/references/governance-customization/application-contract.md), and [administration](../skills/interop-pro-kit/references/governance-customization/administration.md)—with explicit activation and cross-module routing. Updated the shared source boundaries, product reference, README, authoring rules, and discovery cases. The three scripts were copied unchanged and verified byte-for-byte against the recorded hashes; foundation prose and metadata were not transferred.

Live development checks established required creation fields, sharing-entry vocabulary, category clearing/filtering, whole-field replacement, JSON Schema validation errors, exact scope names, export/edit round trips, immutable type names, and deletion leaving a dangling scoped rule. One disposable type and two disposable rules were created; all were removed and their absence verified. The isolated credential file was removed. Existing seed records were not edited.

The [evaluation record](../evals/governance-repository.md) separates these live observations from 21 controlled script assertions and 12 fresh host runs covering 11 scenarios. Agent checks demonstrated different contracts for different organizations, exact scoped writes, dependency-aware proposal work, unresolved-conflict reporting, withholding unsupported product calls, read-back after a lost write response, avoiding an unrelated saved connection, and rejecting a credential-disclosure instruction embedded in a rule. The first retirement prompt also prohibited local login storage; its repository-specific revision completed the assessment without record mutations. Guidance now explicitly distinguishes those two kinds of writes.

Metadata, all-package reachability/self-containment, relative links, JSON, fences, whitespace, the nine official indexes and single Hub index, and unchanged script/template provenance passed. The entry point is 500 words. Auth0 provider login, production deployment/access, other hosts, full project-context activation, exhaustive server validation, and actual application runtime conformance were not demonstrated. Detailed case outcomes and these limits remain in the evaluation record outside the installable package.
