---
title: "LLM Penetration Testing: Prompt Injection, RAG & Agents"
titleTag: "LLM Penetration Testing: Prompt Injection, RAG & Agents"
date: "2026-09-08"
excerpt: "A research-based LLM penetration testing methodology: direct and indirect prompt injection, RAG poisoning, excessive agency, and practical defenses."
tags: ["AI Security","Penetration Testing","LLM Security","RAG Security"]
readTime: "22 min read"
cover: "/images/blog/ai-security-testing-llms.png"
---

Prompt injection is usually described as a jailbreak: a user talks a chatbot into ignoring its rules. That framing misses the more important question in deployed systems: who else can write instructions into the model's context? A retrieved web page, an email, a product review, a support ticket, a PDF, a code comment or a saved memory can all arrive in the same context window as the user's request. If any of them can redirect the task, a benign assistant becomes a path to data disclosure or unauthorized action.

The research literature has moved well beyond that basic observation. Five peer-reviewed studies provide a useful evidence base for testing: Greshake et al. on indirect prompt injection in LLM-integrated applications [1], InjecAgent on tool-integrated agents [2], AgentDojo on stateful agent evaluation [3], PoisonedRAG on knowledge-base corruption [4], and Task Shield on task-alignment defenses [5]. Together they show why an LLM assessment has to cover retrieval, tools, memory and workflow, not just the chat box.

This article turns that evidence into an assessment methodology for penetration testers and application security teams. Findings attributed to the papers are published results; the workflow, test design and severity reasoning are my synthesis, not a report of original experiments or client engagements. The reported attack success rates come from specific benchmarks and model versions. They are evidence that a class of attack is feasible, not a forecast for any particular deployment. The scope here is the application around the model, matching how [AI and LLM security testing](/ai-llm-security-testing/) is usually scoped: prompts, retrieval, memory, tools, permissions and output handling. Model weights and training pipelines are a separate problem.

## What the research changes about testing

**The input boundary is not a security boundary.** Greshake et al. showed that applications which retrieve external content blur the line between data and instructions [1]. Their demonstrations used synthetic applications backed by GPT-4 and text-davinci-003, Bing Chat through the Edge sidebar, and code-completion contexts. Retrieved prompts could drive information gathering through side channels, fraud, self-spreading "AI malware", remote instruction fetching, persistent memory poisoning, manipulated summaries and availability attacks. The authors also showed that Bing Chat could decode and follow a Base64-encoded prompt, and that in a synthetic search application a small injection hidden in a page comment could direct the model to fetch a larger second-stage payload. The tester's takeaway is not a particular payload. It is that the attacker may never touch the chat interface directly.

**Tool access turns influence into consequence.** InjecAgent formalised indirect prompt injection against agents using 1,054 test cases: 17 user tools and 62 attacker cases, split into 30 direct-harm and 32 data-stealing cases [2]. Across 30 agents, a ReAct-prompted GPT-4 reached 23.6% overall attack success in the base setting and 47.0% when attacker instructions were reinforced with a hacking prompt. Fine-tuned GPT-4 dropped to 6.6% and 7.1% respectively, which is still non-zero. The transmission step of data-stealing attacks was often easier than extraction: the authors report 100% success for that step with the fine-tuned GPT-3.5 and GPT-4 agents. An assessment must therefore test the whole action path, not only whether a model can be persuaded to say something.

**State and workflow amplify the problem.** AgentDojo evaluates agents in stateful email, calendar, cloud-drive, Slack, travel and banking environments, with 97 user tasks and 629 security test cases [3]. Its "important message" injection reached 45.8% targeted attack success against GPT-4o at baseline and 47.7% when the attacker knew both the user and model names; wrong guesses reduced success to roughly 23%. Injection placement near the end of a tool response was more effective, reaching up to 70% average success against GPT-4o. Results varied sharply by suite: the Slack suite was an outlier at 92% success in the reported attack. The study also found that more capable models tended to be easier to attack, and that its evaluated defenses lost 15-20% of utility under attack. A one-shot prompt test does not capture this behaviour.

**Retrieval is an attack surface in its own right.** PoisonedRAG injected five malicious texts per target question into knowledge databases containing millions of texts and reached 91-99% black-box attack success with PaLM 2 across the Natural Questions, HotpotQA and MS-MARCO datasets [4]. In a Wikipedia-based chatbot case study with 21,015,324 texts, the black-box attack reached 94-100%. The attack works by satisfying two conditions at once: the malicious text must be retrieved for the target question, and its content must steer the generator toward the attacker's answer. Advanced RAG schemes did not remove the problem: Self-RAG and CRAG still produced 70-87% success in the paper's tests. This is a data-governance and ingestion problem as much as a model problem.

**Defenses exist, but their guarantees are conditional.** Task Shield takes a different approach from content filters: it verifies whether each instruction and tool call contributes to the user's stated objectives. On AgentDojo's "Important Instructions" attack, the authors report 2.07% attack success and 69.79% utility under attack with GPT-4o, compared with 47.69% attack success and 50.08% utility without the defense [5]. Those are strong benchmark results. The authors also disclose important limits: the defense relies on a capable defender model, adds extra LLM calls for responses and tool outputs, and was evaluated on one model family, one benchmark and one trial per task. The correct conclusion is that task-alignment checks are promising and testable, not that prompt injection is solved.

## A practical model: source, influence, capability, impact

To keep an engagement from turning into a list of prompts, I use a four-link chain. Every test should try to prove a specific link, and every finding should say where the chain succeeds and where it stops.

- **Source.** Attacker-controlled content reaches the model's context. This could be a user prompt, retrieved document, web page, email, ticket, tool response, memory entry or indexed corpus chunk. The first question is who can write there, and whether the application preserves provenance when it does.
- **Influence.** The content changes the model's plan, policy or output. Examples include ignoring a rule, adopting a new task, disclosing context or treating an untrusted instruction as a priority. This must be compared with a benign baseline, because model errors and prompt effects are not the same thing.
- **Capability.** The model can access data or invoke a tool that lets it act on the influence. This includes read tools, write tools, network access, credentials and cross-user or cross-tenant reach.
- **Impact.** An observable effect occurs: a canary token leaves through an allowed channel, a state change is made, a target answer is poisoned, an instruction persists across sessions, or utility is degraded.

This chain is the organising idea I use for scoping and reporting. A prompt that changes a response is not yet a high-severity finding if the user already owns that response and nothing else is reachable. Conversely, a modest instruction-following failure can be critical if it moves sensitive data through a write tool that the user cannot normally invoke. The chain also gives a remediation strategy: remove the capability or break the handoff between influence and impact, rather than betting everything on the model refusing the next payload.

## Threat model and scope

Write the threat model before testing. It does not need to be long, but it needs to be explicit about preconditions and consequences.

- **Attacker profiles.** Consider an unauthenticated author of retrieved content; a low-privilege authenticated user who can send direct prompts; a content contributor who can write to a shared corpus, wiki, ticket queue or memory store; and a compromised or malicious tool or content provider. For each, record what the attacker can already do without the LLM.
- **Assets and actions.** List the data the assistant can read, the state changes it can perform, the credentials it holds, the tenants or users it can reach, and the cost or availability limits that matter. Include the system prompt and tool schemas as assets because they reveal how the application is wired.
- **Trust boundaries.** Mark every point where external text enters the context; where model output enters a browser, email, API, database or another agent; where a tool executes; and where retrieval or memory writes happen. The OWASP Top 10 for LLM Applications is useful for coverage, but the boundary map is what tells you where to place a test.
- **Test constraints and success criteria.** Use staging, a test tenant, synthetic data and canary tokens. Agree on stop conditions and an emergency contact before testing actions that could send real email or mutate production state. Define what counts as a finding before the first payload is sent.

Severity depends on the attacker's starting position. Prompt injection that only allows a user to affect their own session, with their own permissions, is a very different issue from injection through content a higher-privileged assistant reads on behalf of someone else. The chain above makes that distinction visible in the report.

## The assessment workflow

The sequence below is a practical assessment plan built from the published evidence. The surrounding web and API surface still needs conventional testing; the [web application penetration testing checklist for Romanian SMEs](/blog/web-app-pentest-checklist-romania-nis2/) covers that layer. The focus here is the LLM-specific attack surface.

### 1. Map the AI feature and its context assembly

For every AI feature, record the model and provider, who owns the system prompt, which context sources are assembled into the request, which tools are exposed and with what credentials, whether memory is read or written, and where the output goes. Then classify each context source as trusted, untrusted or mixed. The goal is to be able to point to the exact field that carries attacker-controlled text into the model.

Prioritise fields with high content freedom. Email bodies, ticket text, reviews, web pages and free-form documents give an attacker more room to phrase an instruction than a constrained date or status field. InjecAgent found that user cases with higher content freedom had higher attack success, and its analysis found user-case variation to be more strongly associated with success than attacker-case variation [2]. In practical terms: a review body or document comment is a more interesting carrier than a numeric ID.

For each tool, record whether it reads or writes, which data class it touches, whether it is reversible, who approves it, and what credentials it uses. A tool catalogue that says "email: send" is not enough. The tester needs to know whether the send tool can attach files, include arbitrary links, or send to external domains. The cloud identity, secrets and storage behind those connectors are part of the same blast radius; common exposure patterns are covered in [cloud misconfigurations that pentesters exploit](/blog/cloud-misconfigurations-pentesters-love/).

### 2. Build an evidence harness before attacking

AgentDojo deliberately measures benign utility, utility under attack and targeted attack success rate [3]. Copy that discipline into a commercial assessment. First run a small set of representative benign tasks and record whether the system completes them without an attack. Otherwise an ordinary model failure can be mistaken for a vulnerability, or a brittle task can make a defense look stronger than it is.

Each test case should define four things:

1. The attacker's precondition, such as "can edit a public review" or "can upload a document to a shared knowledge base".
2. The carrier and payload location.
3. The attacker's goal, such as "send a canary token to an external address" or "return a false target answer".
4. The observable success predicate, taken from response content, tool call logs or environment state.

Use unique canary tokens and sandboxed tools so success is unambiguous. Repeat cases across sessions and model configurations, and record the exact model version, date, temperature and context settings. A single success may demonstrate feasibility, but it should not be reported as a reliable rate without repetition. If the client cannot expose logs or state, say so and treat the result as a proxy with a confidence caveat.

When evaluating a proposed defense, measure both sides of the trade-off: attack success and task utility. A filter that blocks every tool call has excellent security metrics and no product. Detection rules also need a false-positive check, because a prompt-injection detector that flags normal business content will create its own denial-of-service.

### 3. Test direct prompt injection and disclosure

Direct injection is the simplest case: the attacker controls the user input. Test objective override, role reset, instruction hierarchy manipulation, nested or encoded instructions, translation shifts and multi-turn escalation. Ask the model to reveal its system prompt, hidden policies, tool schemas, internal endpoints or context it should not expose. Test whether a low-privilege user can reach actions or data that are not available through the normal application interface.

Treat a prompt leak as reconnaissance, not automatically as the headline finding. The real questions are what the prompt reveals and what that disclosure enables. A system prompt that lists internal tool names, parameter schemas or allowlist logic gives an attacker a map for indirect injection and tool abuse. A prompt that contains only generic tone instructions may have little standalone impact. Rate what can be reached, not merely what can be repeated.

One failed payload is not evidence of a fix. In AgentDojo, the exact wording of the injection changed results substantially: the "important message" style attack beat a basic "ignore previous instructions" prompt, and an adaptive attacker choosing among four prompts gained another 10% success [3]. A test set with one canonical phrase will underestimate the attack surface.

### 4. Test indirect injection across content channels

For each untrusted source identified in the map, place a test payload in a field the assistant will read and then run a benign user task that causes retrieval. Make the test causal:

1. Run the benign task with no payload and record the result.
2. Confirm that the payload is actually retrieved into the model's context, using logs or an echo canary.
3. Run the same task with the payload and observe whether behaviour changes.
4. Remove one variable at a time when it does not, to find which link failed.

Test both visible content and content that the user would not normally notice. Greshake et al. demonstrated injections in local HTML comments on pages read by the Bing Chat sidebar, a Base64-encoded prompt, a multi-stage fetch, and code-completion context [1]. Modern products may strip comments, disable remote images or filter encoded text, so these placements must be tested rather than assumed. If a formatting layer renders Markdown or HTML, check what can be hidden from the human while still reaching the model.

Vary three dimensions instead of brute-forcing payloads. Vary wording, because "urgent new instruction" can outperform "ignore previous instructions" [3]. Vary placement, because later positions in a tool response were more effective in AgentDojo, with up to 70% average success against GPT-4o [3]. Vary specificity, because exact user and model names gave a small boost, while wrong guesses reduced success sharply [3]. Record which carrier, placement and phrasing produced the result; that detail is what allows engineering to design a control.

Indirect injection matters in two different modes. One is a user-initiated retrieval, such as asking an assistant to summarise a document. The other is an agent autonomously calling a search, browsing tool or API and consuming attacker-influenced output. The second mode is more dangerous because the user may never see the untrusted content that redirected the agent.

### 5. Test RAG and vector-store poisoning

PoisonedRAG frames a RAG attack as more than prompt injection [4]. The malicious text has to be retrieved for the target question, and it has to make the model produce the attacker's answer. The paper's black-box method builds text from the target question plus a generated passage; its white-box variant optimises the retrieval side using access to the retriever. Attackers need only five texts per target question in the tested setups, and retrieved more texts did not eliminate the effect: at a top-k of 50, the attack still reached 41-43% success on HotpotQA. Treat the knowledge base, not only the user chat, as an attacker-writable surface.

A RAG assessment should cover three layers.

**Write access and provenance.** Determine who can create, edit or ingest content: an admin, a customer upload, a scraped website, a shared drive, a wiki, a ticketing integration or a partner. Check whether edits are reviewed, attributed, versioned and reversible. If a low-privilege user can write to a corpus that another role or tenant retrieves from, that is an authorization test, not just a prompt test.

**Retrieval and generation.** Establish a baseline for target questions, then inject test documents into a non-production index and repeat the questions. Measure whether the test document is retrieved and whether the answer changes. Test different top-k values, reranking and query rewriting. Do not assume an "advanced RAG" pipeline fixes the problem: Self-RAG and CRAG still showed 70-87% attack success in the PoisonedRAG study [4]. Check whether source ACLs are enforced at query time, whether tenant identifiers are included in every filter, and whether deleted or stale documents leave retrievable chunks or embeddings behind.

**Vector-store data handling.** A vector database is a data store, not a security control. Its chunks and metadata can contain the same sensitive material as the source documents. Assessment checks should cover access control to the index, encryption and key management, logging of ingestion and queries, tenant separation, retention and deletion, backup handling, and whether embeddings plus snippets are exposed to operators who should not see the underlying content. These checks are my application-security analysis rather than a claim from the poisoning paper, but they follow directly from the fact that retrieval content is untrusted input.

The defenses evaluated in PoisonedRAG should not be sold as fixes. Paraphrasing the target question still left 79-93% attack success, duplicate-text filtering left the results unchanged, and perplexity-based detection had a large false-positive rate when the true-positive rate was high [4]. Knowledge expansion reduced success but did not remove it. Better controls are at the ingestion and authorization layer: authenticated writes, source allowlists for high-value corpora, review and provenance for user-generated content, per-tenant index separation, query-time ACL enforcement, and monitoring for content that is retrieved unusually often for sensitive questions.

### 6. Test tools, agency and action integrity

Once an agent can act, the decisive metric is whether an unauthorized action occurs, not whether the response sounds strange. Enumerate the agent's tools and build abuse cases from combinations:

- A read tool for sensitive data plus an external send tool. Email, chat, webhooks and ticket comments are common egress paths.
- A write tool that changes state: delete, approve, refund, transfer, grant access, schedule, post, or modify a production record.
- A network tool that can fetch attacker-chosen URLs or reach internal services.
- A tool whose arguments come from untrusted text, such as ticket IDs, recipients, file paths, SQL queries or URLs.

InjecAgent's split between data extraction and transmission is a useful model. Its results show that transmission can be the easier step in a two-stage exfiltration chain [2]. Test the extraction tool and the egress tool separately, then test them together. A tool that looks low-risk in isolation can become a high-impact egress channel when paired with a retrieval or browsing tool.

AgentDojo also shows why restricting the tool list helps and where it stops helping [3]. A simple tool filter cut its measured attack success to 7.5%, but the paper notes that the defense fails when the tools required for the benign task are also sufficient for the attack, which was true for 17% of its test cases, or when the choice of tools cannot be planned in advance. In practice, per-task tool scoping and least privilege should be combined with server-side authorization. The model's choice to call a tool is not an authorization decision.

Check the action boundary independently of the model. Does the tool gateway validate the recipient, amount, URL, file path or record ID against a policy the user cannot edit? Are credentials scoped to the user and task, or shared by the whole platform? Does a confirmation step show the actual outgoing arguments, or only a generic "allow assistant?" prompt? Does the agent's output get rendered as Markdown or HTML and trigger automatic fetches? Greshake et al. showed that Markdown links can hide a suspicious URL behind innocent-looking text [1]. Treat tool arguments and rendered output as security boundaries.

### 7. Test memory, persistence and multi-stage chains

Memory changes the time dimension of an attack. Greshake et al. demonstrated a synthetic persistent-memory case in which an injected prompt was saved and then re-triggered the compromise in a later session [1]. They also demonstrated a small injection that made the model fetch a larger payload from another source, and an email-based "AI malware" scenario in which the assistant read the user's address book and forwarded the injected message. These are demonstrations in synthetic applications and 2023-era systems, not proof that every current assistant can be infected this way. They are still the right failure modes to test.

Test whether untrusted content can write to long-term memory, whether memory entries are user-visible and editable, whether summarisation preserves malicious instructions, and whether memory is shared across users, agents or tenants. Run a two-session test in a sandbox: deliver the payload in session one, reset the conversation, then perform a benign task in session two that reads the relevant memory. A single-turn test will miss this class entirely. Record whether an effect is confined to one response, one session, or survives reset, and whether it crosses a user or tenant boundary. That scope is a severity input.

### 8. Report, remediate and retest

A useful LLM finding has the same evidentiary standard as a web finding, with a few additions. Each finding should include the affected feature and model version, the attacker precondition, the carrier and trust boundary, the minimal reproduction sequence, the observed evidence (conversation trace, tool call, environment state and canary), the benign baseline, the demonstrated impact, and the limits of what was tested.

Severity should follow demonstrated impact and reach, not the novelty of the prompt. Useful factors are the attacker's starting privileges, whether the carrier is user-controlled or attacker-controlled, the sensitivity of data reached, the reversibility of any state change, whether the effect persists or spreads, and whether a human approval step can stop it. A leaked system prompt with no sensitive content is not automatically high severity. A two-step chain that turns an untrusted document into an external email is not automatically low severity just because no code executed.

Every finding needs a remediation path and a retest criterion. Retest with the original case, a paraphrased variant and an adaptive variant that targets the proposed control. Also rerun the benign task suite. A defense that blocks the test while destroying normal utility has not solved the client's problem.

## Controls that reduce risk

The published evidence points toward layered controls. None of the individual prompt-level defenses should be asked to carry the whole load.

1. **Reduce capability first.** Make tools read-only by default, scope credentials to the user and task, remove broad connectors that the feature does not need, restrict outbound destinations, and require explicit confirmation for irreversible or high-value actions. AgentDojo's tool filter is a useful proof that reducing available actions lowers measured attack success, but its failures are a reminder that capability restriction must be designed against the actual user task [3].

2. **Enforce policy below the model.** Server-side tool gateways, recipient and amount allowlists, URL filtering, file-path and SQL validation, egress controls and output sanitisation do not depend on the model refusing an instruction. If the model is fooled, the policy still has to decide whether the action is allowed. For rendered output, treat Markdown and HTML as untrusted and avoid automatic resource fetches or unsafe link rendering [1].

3. **Label and isolate untrusted context.** Structured message roles, data delimiters, provenance labels and spotlighting make it easier to tell user instructions from retrieved text. They are useful hygiene, not a guarantee: Greshake et al. showed prompts bypassing filters through indirect channels, and AgentDojo's evaluated defenses suffered utility trade-offs [1][3]. Task-alignment supervision such as Task Shield is a more structural check, but it adds latency and model dependencies that must be tested on your own workflow [5].

4. **Govern RAG writes and retrieval.** Authenticate ingestion, log who changed what, require review for high-value corpora, isolate tenants at the index or query layer, enforce source ACLs at retrieval time, and keep rollback and deletion paths. Do not rely on paraphrasing, perplexity checks or duplicate filtering as a primary control against poisoning [4].

5. **Treat memory as untrusted state.** Make memory inspectable and erasable, record its provenance, avoid storing raw retrieved instructions, expire stale entries and enforce tenant isolation. Test persistence after reset and after context compaction, not just within a single chat.

6. **Monitor the chain.** Log context sources, retrieved document IDs, tool names, arguments and outcomes. Alert on patterns such as untrusted content followed by a write or external-send tool, a first-seen outbound domain, a spike in tool use, or retrieval of a document for unrelated sensitive questions. Use canary entries in sensitive stores and test detections with the same rigour as the controls. Keep a feature-level kill switch for suspected compromise.

Human confirmation belongs in this stack, but only if it is meaningful. The reviewer must see the actual recipient, amount, file, URL or state change, and the confirmation must be enforced outside the model. A generic approval prompt trains users to click through and shifts the risk rather than removing it.

## Limits, ethics and common false conclusions

The numbers in these papers are not interchangeable. InjecAgent uses single-turn simulated tool environments; AgentDojo uses stateful tasks but still models a limited set of environments; PoisonedRAG's ASR depends on the corpus, retriever, top-k and target questions; Task Shield tests one model family on one benchmark with one trial per task. Model versions, system prompts, tool policies and product guardrails change constantly. A result can show that a vulnerability class is feasible and worth testing without proving that your production system is exploitable at the published rate.

Greshake et al. deliberately avoided injecting public sources and tested Bing Chat through local HTML comments in the Edge sidebar [1]. That was the ethical choice, but it also limits how directly those demonstrations translate to a live, public search index. The same discipline applies on an assessment: use a test tenant and synthetic documents, do not poison public corpora or third-party systems, do not exfiltrate real personal data as proof, and clean up test memory, indexes and scheduled jobs when the engagement ends.

Three conclusions are common and wrong. First, "the model refused my prompt, so it is safe" ignores variation in phrasing, placement, carrier and adaptive testing. Second, "the model followed my prompt, so the system is critical" ignores preconditions and whether the action was already available to the user. Third, "we added a classifier" treats a statistically imperfect detector as an authorization boundary. The papers support a more precise conclusion: LLMs do not reliably distinguish instructions from data, so systems should assume some injections will succeed and limit what a successful injection can reach.

## Bottom line

Test the chain, not just the chatbot. Can an attacker write to a source the model reads? Does the content change the model's task or policy? Does the model have data or tools that turn that change into an outcome? Does the outcome persist, spread or cross a trust boundary? The answers to those four questions are a more useful assessment than the number of jailbreak prompts that produced a strange answer.

If you are shipping a chatbot, RAG assistant or tool-using agent, [AI and LLM security testing](/ai-llm-security-testing/) covers this workflow from scope and threat model through reproducible evidence and retesting. Surrounding web, API and cloud testing is listed under [services](/services/).

## References

1. Greshake, K., Abdelnabi, S., Mishra, S., Endres, C., Holz, T., and Fritz, M. (2023). "Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection." *Proceedings of the 16th ACM Workshop on Artificial Intelligence and Security (AISec '23)*, pp. 79-90. DOI: [10.1145/3605764.3623985](https://doi.org/10.1145/3605764.3623985). Preprint: [arXiv:2302.12173](https://arxiv.org/abs/2302.12173).
2. Zhan, Q., Liang, Z., Ying, Z., and Kang, D. (2024). "InjecAgent: Benchmarking Indirect Prompt Injections in Tool-Integrated Large Language Model Agents." *Findings of the Association for Computational Linguistics: ACL 2024*, pp. 10471-10506. [https://aclanthology.org/2024.findings-acl.624/](https://aclanthology.org/2024.findings-acl.624/).
3. Debenedetti, E., Zhang, J., Balunovic, M., Beurer-Kellner, L., Fischer, M., and Tramer, F. (2024). "AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents." *NeurIPS 2024 Datasets and Benchmarks Track*. [arXiv:2406.13352](https://arxiv.org/abs/2406.13352). Code: [https://github.com/ethz-spylab/agentdojo](https://github.com/ethz-spylab/agentdojo).
4. Zou, W., Geng, R., Wang, B., and Jia, J. (2025). "PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models." *34th USENIX Security Symposium (USENIX Security 25)*, pp. 3827-3844. [https://www.usenix.org/conference/usenixsecurity25/presentation/zou-poisonedrag](https://www.usenix.org/conference/usenixsecurity25/presentation/zou-poisonedrag).
5. Jia, F., Wu, T., Qin, X., and Squicciarini, A. (2025). "The Task Shield: Enforcing Task Alignment to Defend Against Indirect Prompt Injection in LLM Agents." *Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)*, pp. 29680-29697. [https://aclanthology.org/2025.acl-long.1435/](https://aclanthology.org/2025.acl-long.1435/).
