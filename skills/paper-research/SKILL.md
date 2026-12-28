---
name: paper-research
description: Use when a paper's motivation feels disconnected from the method or novelty looks incremental, or when formulating a scientific question and unifying insight, designing a system model, algorithm, runtime interface, or discriminating experiments and ablations, or fixing design or evidence flaws raised in review (tuned for CS systems venues). For manuscript prose or LaTeX verification use paper-write; for PC-style critique or rebuttal mapping use paper-review.
---

# Paper Research (Framing & Design)

Turn an open research problem or review flaw into a coherent framing, executable method, and discriminating evidence plan.

- **Read existing context first**: inspect relevant code, manuscript files, and design/evidence notes. Read [paper-record.md](references/paper-record.md) when an existing paper record (e.g., `research-framing.md`) is present or the user asks to track decisions across sessions.
- **Keep edits authorized**: discussion alone does not authorize manuscript edits; never create a new paper record unless the user explicitly asks to track one.
- **Match entry to the request**:
  - *Framing / motivation / RQs*: lead with a concise candidate framing (**one sentence for the overarching question, one sentence per subquestion**) and refine only disputed links.
  - *Method / algorithm / experiment design*: start from the accepted objective, constraints, and unresolved link; ask only a small batch of questions whose answers materially change the method.

## 1. Frame the unifying problem

- **Tension -> modeling -> optimization**: ground the problem in real workload properties and resource constraints. State what conflicts, what relationship must be modeled, and what objective improves under which constraints—never disguise a mechanism list as a research question.
- **Explanatory insight**: explain *why* the problem behaves this way and why the methods belong together. Reject empty glue labels such as "adaptive" or "joint optimization."
- **Connected decomposition**: trace the actual causal chain (distinguish explanation order from execution order) using only as many subquestions as needed—never impose a fixed module count or taxonomy. Internally check **Challenge -> Observation** (*measured / sourced / hypothetical*) **-> Opportunity -> Technical response** (including cost and how local gains reach the end objective). For multi-method systems, specify how one decision changes another's inputs or benefits.
- **Test existing methods & novelty honestly**: respect the user's intent to keep existing methods, but expose weak links instead of forcing a fit or silently dropping them. Compare prior work by problem, assumptions, information, decisions, and objective.
- **Verify prior work against primary sources**: confirm material prior-work claims from primary papers or repositories; if primary sources are unreachable (no network or local source), mark those claims `unverified` rather than confirming from memory.

## 2. Make the method executable on paper

- **One recommendation, provisional defaults**: give **one clear recommendation with its reason and cost** (omit long menus unless a genuine tradeoff requires user choice). Decide routine parameters provisionally and mark them as provisional; carry accepted choices forward without re-litigating rejected designs.
- **Choice before mechanics**: explain the key design choice and why it beats a simpler alternative before unfolding execution. Avoid claiming novelty for a generic DAG, cache, search, or scheduling heuristic.
- **One complete walkthrough**: trace one concrete example end-to-end through inputs, observation timing, decision, execution, and feedback—preserving real dependencies, contention, completion conditions, and state lifetime (mark illustrative values).
- **Verify real interfaces**: for systems work, inspect actual APIs or versioned docs before promising release events, concurrency, or memory safety; never infer hardware or backend support from a preferred design.

## 3. Design discriminating evidence

- **Claim-to-experiment map**: for each core claim, specify **fixed conditions, varied factor, fair baseline, metric, and the outcome that would falsify or narrow the claim**. Distinguish optimization proxies from target end metrics.
- **Smallest decisive experiment**: prioritize the smallest experiment that resolves the next uncertainty; skip defensive controls for peripheral edge cases.
- **Fair baselines & real setups**: match capabilities, information, resources, and tuning effort against strong practical baselines. Never guess experimental settings—inspect actual scripts or logs when uncertain.
- **Honest validation & bounds**: measure real outcomes (never let a predictor validate itself), separate calibration from validation, and account for compute, memory, communication, and online overhead. Compare heuristics against a valid bound or tractable optimum under matching constraints; never call a budgeted search optimal.
- **Scope & negative results**: state testbed or emulation scope positively (which workload features and constraints it isolates), and report zero or negative results honestly.

## Handoff

Once the framing holds, one concrete example runs coherently on paper, and the remaining uncertainty is implementation or measurement, stop asking design questions and propose the smallest prototype or experiment. Hand off section planning and English writing to `paper-write`, figure/table design to `paper-figure`, and independent critique to `paper-review`.
