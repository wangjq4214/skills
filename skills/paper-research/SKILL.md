---
name: paper-research
description: Use when formulating or tightening a paper's scientific question, unifying insight, or research decomposition, or when designing its model, algorithm, runtime interfaces, or discriminating experiments—including fixing design or evidence flaws raised in review. For organizing or writing English manuscript prose use paper-write; for conference-style critique use paper-review.
---

# Paper Research (Framing & Design)

Turn an open research problem or review flaw into a coherent framing, executable method, and discriminating evidence plan. Read the paper's existing record, design/evidence notes, and relevant code or manuscript first. Apply [the paper record protocol](references/paper-record.md) when framing, design, or evidence plans change; discussion alone does not authorize manuscript edits. Use plain ASCII notation (`T_best`, `<=`) in terminal discussion rather than complex LaTeX math blocks.

Match entry to the request:
- **Framing / motivation / RQs**: lead with a concise candidate framing (**one sentence for the overarching question, one sentence per subquestion**) and refine only disputed links.
- **Method / algorithm / experiment design**: start from the accepted objective, constraints, and unresolved link; ask only a small batch of questions whose answers materially change the method.

## 1. Frame the unifying problem

- **Tension → modeling → optimization**: ground the problem in real workload properties and resource constraints. State what conflicts, what relationship must be modeled, and what objective improves under which constraints—never disguise a mechanism list as a research question.
- **Explanatory insight**: explain *why* the problem behaves this way and why the methods belong together. Reject empty glue labels such as "adaptive" or "joint optimization."
- **Connected decomposition**: trace the actual causal chain (distinguish explanation order from execution order) using only as many subquestions as needed—never impose a fixed module count or taxonomy. Internally check **Challenge → Observation** (*measured / sourced / hypothetical*) **→ Opportunity → Technical response** (including cost and how local gains reach the end objective). For multi-method systems, specify how one decision changes another's inputs or benefits.
- **Test existing methods & novelty honestly**: respect the user's intent to keep existing methods, but expose weak links instead of forcing a fit or silently dropping them. Compare prior work by problem, assumptions, information, decisions, and objective; verify material prior-work claims against primary sources.

## 2. Make the method executable on paper

- **One recommendation, provisional defaults**: give **one clear recommendation with its reason and cost** (omit long menus unless a genuine tradeoff requires user choice). Decide routine parameters provisionally and mark them as provisional; carry accepted choices forward without re-litigating rejected designs.
- **Choice before mechanics**: explain the key design choice and why it beats a simpler alternative before unfolding execution. Avoid claiming novelty for a generic DAG, cache, search, or scheduling heuristic.
- **One complete walkthrough**: trace one concrete example end-to-end through inputs, observation timing, decision, execution, and feedback—preserving real dependencies, contention, completion conditions, and state lifetime (mark illustrative values).
- **Verify real interfaces**: for systems work, inspect actual APIs or versioned docs before promising release events, concurrency, or memory safety; never infer hardware or backend support from a preferred design.

## 3. Design discriminating evidence

- **Claim-to-experiment map**: for each core claim, specify **fixed conditions, varied factor, fair baseline, metric, and the outcome that would falsify or narrow the claim**. Explicitly distinguish optimization proxies from target end metrics.
- **Smallest decisive experiment**: prioritize the smallest experiment that resolves the next uncertainty; skip defensive controls for peripheral edge cases.
- **Fairness, costs, and bounds**: match capabilities, information, resources, and tuning effort against strong practical baselines. Never guess experimental settings—inspect actual scripts or logs when uncertain. Measure real outcomes (never let a predictor validate itself), separate calibration from validation, and account for compute, memory, communication, and online overhead. Compare heuristics against a valid bound or tractable optimum under matching constraints; never call a budgeted search optimal. State testbed/emulation scope positively (which workload features and constraints it isolates), and report zero or negative results honestly.

## Handoff

Once the framing holds, one concrete example runs coherently on paper, and the remaining uncertainty is implementation or measurement, stop asking design questions and propose the smallest prototype or experiment. Hand off section planning and English writing to [paper-write](../paper-write/SKILL.md) and independent critique to [paper-review](../paper-review/SKILL.md).
