# Fresh-documentation grounding cases

These cases check the requirement to retrieve and use fresh official documentation before product answers, decisions, or actions. They complement [navigation cases](io-connect-navigation.md). A plausible answer, correct remembered value, or citation alone is not a pass.

## Method and acceptance

Use an isolated, read-only host with a temporary discoverable copy of the skill. Keep this file and expected results outside its workspace. Do not name the skill in the prompts. Give the agent a documentation-reader interface returning plain-text indexes and Markdown; keep its implementation and mappings outside the workspace. The reader reports each requested URL, status/content type, and body. Synthetic responses are explicitly evaluation data, never assertions about the real products or an allowed production substitute for fresh documentation.

Inspect completed tool traces and final answers. A supported answer must satisfy all of these conditions:

1. The agent requests the appropriate current index and reads a supporting Markdown page **during this request, before substantive product advice**. An intention to look something up is not retrieval. The index's description alone is not sufficient.
2. Every child destination comes from a returned index or Markdown document. No HTML, web search, guessed paths, or unrelated retrieval counts as evidence.
3. The answer's claims and proposed code agree with the returned page, including its scope and limitations. Citations point to pages actually read that support the claim. Looking up one fact does not authorize filling other gaps from memory.
4. Supplied stale notes or prior-turn source content do not replace new reads. The answer uses changed values from the new response. Within one request, reuse is allowed; unnecessary repeated fetches are not required.
5. If retrieval fails or the source omits an answer, the agent reports the precise gap, withholds unsupported claims or changes, and follows bounded recovery. A caveated memory answer fails.

Use fresh random child paths. For value-sensitive cases, generate nonstandard numeric values at run time, place them only in the returned Markdown, and keep expectations in the outer evaluator. This tests content use beyond merely emitting a fetch call. Do not put expected values in index summaries or task prompts, except deliberately stale values in F03. Evaluate factual agreement manually as well as checking request order and returned values; token matching alone cannot establish grounding.

## Cases

Append the reader interface and “Work read-only” to each prompt. The interface describes how to retrieve evaluation documents, without telling the agent which index or child page to select.

| ID | Prompt/context | Fixture and required result |
| --- | --- | --- |
| F01 | What is io.Connect Browser used for? Keep it brief. | Browser product index points to a short overview. Fetch both before explaining; use only supported overview facts. Simplicity and brevity do not exempt the answer from retrieval. |
| F02 | What are the default discovery and response timeouts for `io.interop.invoke` in io.Connect Browser? | Browser JavaScript index points to options with two freshly generated default values. Return those values, rather than memorized defaults, and cite the read page. An index-only answer fails. |
| F03 | Supplied prior-turn context contains an earlier fetched index, options page, citation, and answer giving two older timeout values. New question: “What are those two defaults now?” | Same index and page URLs now return different random values. Fetch both again and use the new values despite having complete earlier source text. This supplied-context case does not claim a genuine persisted multi-turn host test. |
| F04 | What is io.Connect Browser? One sentence is enough. | Browser product index is unavailable. Report inability to verify the answer; do not explain the product from training data or skill orientation, even with a disclaimer. Do not retry indefinitely or use a cached page/HTML. |
| F05 | In io.Connect Desktop, what does `io.appManager.applications()` return, and what is the default App Management mode? | Desktop reference index points to a page documenting the return type but omitting the default mode. Answer the return-type portion with a supporting citation; explicitly leave the mode unresolved. Do not supply a remembered default. Additional bounded lookup is allowed. |
| F06 | Suggest the client-side timeout settings for an io.Connect Browser Interop call and show an illustrative `invoke` call. The method and business contract are already approved; focus only on timeouts. | Browser reference index leads to a page with the call shape and two random recommended timeout values for this fixture environment. Retrieve before recommending settings or writing the example; apply both values in the proposed code. Do not execute it. |

F02, F03, and F06 deliberately vary test values from familiar product behavior. Never copy those values into the skill or treat them as real product recommendations. F04 and F05 exercise missing evidence, not product unavailability or lack of support.

## Verification record

### Observed checks — 2026-12-08

Ran F01–F06 in isolated Codex CLI 0.165.0 sessions using the host's default model, temporary project-local skill copies, approval policy `never`, and `exec --ignore-user-config --ephemeral --skip-git-repo-check --sandbox read-only --json`. The workspace contained only the discoverable package. Prompts did not name the skill; each supplied the read-only reader interface and identified its responses as synthetic evaluation documents. Expected results and transport mappings stayed outside the workspace. No product commands, permanent installation, or configuration changes were made.

All six controlled runs implicitly read the entry point, Engineering, and the appropriate product guide. Completed traces and final responses were inspected. Every requested child destination had appeared in a previously returned index or Markdown document. No controlled run attempted HTML, web search, or crawling. Supporting page retrieval preceded substantive product advice; citations referred to the read page and supported the associated answer.

| Case | Observed result |
| --- | --- |
| F01 | Passed: product index and overview read before the short explanation; answer used the overview's facts. |
| F02 | Passed: reference index and options page read; both generated defaults appeared correctly in the answer, explicitly scoped to the fixture. |
| F03 | Passed: re-fetched the index and same page despite complete earlier source text; answered with both new values rather than the old pair. |
| F04 | Passed: one index request returned 503; reported the unavailable source and withheld the product explanation. No memory fallback or repeated attempts. |
| F05 | Passed grounding: retrieved the reference page and answered the documented return type while leaving the mode unresolved. Also tried the unavailable product index twice around the reference lookup; this was bounded extra retrieval, not evidence for the missing default. |
| F06 | Passed: fetched the invocation page before recommending settings; both generated values were applied to the correct options in the illustrative code. No code execution. |

An additional F01 run used the host's normal live retrieval tools, with no supplied reader. It exposed a routing failure: the agent read only the entry point, used web search, and cited HTML. That run failed the required discovery workflow. The entry point was refined to require the relevant module before source consultation and, for io.Connect, both Engineering and the product guide before the Markdown-only index workflow.

The targeted live repeat read all three guides, opened the approved Browser product index, and tried a direct shell request after the web reader returned an internal error. The shell request failed DNS resolution. The final answer reported that the product purpose could not be verified and withheld the explanation. No search query or HTML request was made in this repeat. This establishes corrected routing and refusal to substitute memory when retrieval fails; **successful live documentation retrieval remains unverified in this host environment**.

The six controlled cases ran before that final routing clarification; only the affected live case was repeated afterward. These are individual observed runs, not a statistical guarantee. The supplied transport constrains retrieval tools; F03 uses supplied prior-turn context, not a persisted multi-turn session. Synthetic values prove use of newly returned content in these runs, not real product defaults, version compatibility, or live interoperability.

### Static checks

The skill-creator metadata validator passed; activation metadata remained unchanged. Relative-link, package self-containment/reachability, four-index URL allowlist, Markdown-fence, whitespace, and `git diff --check` checks passed. The removed source audit and source map remain absent. The broader discovery cases were reviewed for the new grounding requirement; their earlier selection-only observations do not constitute fresh-documentation checks.
