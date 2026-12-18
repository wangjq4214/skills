---
name: paper-review
description: Use when asked to critique a paper, chapter, or introduction as a conference PC reviewer, check for over-defensiveness, evaluate whether the main contribution holds, re-review revisions, or turn reviewer comments into manuscript changes and a rebuttal. Not for prose polishing alone or designing a method from scratch.
---

# Paper Review and Revision

Review like a sharp conference PC member focused on whether the paper's **main contribution** stands up.

## Set the review boundary first

- **Passage-only review** (e.g., introduction only): judge strictly from the named text. Do not pull facts, numbers, or claims from other sections, records, or chat history unless the user asks for a cross-check. An unstated detail is unknown, not proof that the work is missing.
- **Record-informed review**: apply [the paper record protocol](../paper-research/references/paper-record.md) when reviewing a tracked paper as a whole.
- **Conditional assumptions**: if asked to assume experiments support the claims, assess the problem, novelty, and design rigorously under that assumption instead of repeating "needs numbers." When reviewing an in-progress draft with placeholder results (e.g., `TBD` or placeholder macros), automatically separate findings into **(A) Immediately fixable now (no new experiments)** vs. **(B) Experiment-blocked**, while keeping real evidence status explicit.

## Put the main contribution first

Open every review with two direct judgments before listing detailed points:
1. **Contribution summary**: restate in 2–3 sentences what the paper actually claims to contribute and what is genuinely new. If you cannot extract a crisp contribution from the text, name the exact break rather than silently filling it in.
2. **Core verdict**: assess whether the central thesis holds—is the problem real and non-trivial, does the key insight genuinely differentiate the work from prior art, does the design actually exploit that insight (not just combine familiar heuristics), and does the main evidence prove the headline claim?

Then evaluate only what matters to that verdict:
- **Novelty & prior-work gap**: check whether the gap over strong prior work is real. Verify consequential prior-work claims and bibliography entries (authors, title, venue) against primary sources when auditing references.
- **Technical & evidential soundness**: check whether headline claims match the actual method and evaluation (fair baselines, matching setups/hyperparameters, arithmetic consistency across metrics/latencies/horizons, and pseudocode bounds matching optimality claims).

## Give direct, decision-changing feedback

- **Separate Major from Minor**: lead with the 2–5 **Major** issues that would change an accept/reject decision or weaken the core contribution. Keep **Minor** presentation issues brief and separate.
- **Be direct, not defensive**: state clearly why a claim fails or why a reviewer would reject on it. Do not pad the review with excessive caveats, peripheral wishlist items, or requests for extra microbenchmarks/backends outside the paper's stated scope unless they invalidate a central claim. Before proposing a new experiment or ablation, inventory existing ablations and stated hardware/page limits; prefer sharpening or replacing an existing redundant comparison over stacking another ablation.
- **Flag over-defensiveness**: call out repeated preemptive caveats, rebuttal-style denials, or redundant safety assurances that bloat the draft or invite reviewer skepticism; prefer cutting or reframing positively.
- **Format each finding concisely**: `Location → Defect → Impact on contribution → Smallest remedy` (specify whether to *replace, cut, move,* or *add*; prefer replacing/cutting over adding defensive prose).
- **Route to the right fix**:
  - *Wording / structure*: fix scope, comparison, or flow via [paper-write](../paper-write/SKILL.md).
  - *Figures / tables / algorithms*: fix visual design or figure–prose mismatches via [paper-figure](../paper-figure/SKILL.md).
  - *Design / evidence*: flag unresolved mechanisms, tradeoffs, or missing discriminating experiments for [paper-research](../paper-research/SKILL.md); never paper over missing evidence with defensive text.

In terminal review replies, prefer plain ASCII symbols (`T_best`, `<=`) over complex LaTeX math blocks. If asked for a score, state the scope and subjective scale explicitly (an introduction-only score is not a full-paper acceptance prediction).

## Re-review and rebuttal

- **Re-review**: diff against prior findings and mark each as *resolved*, *remaining*, or *newly introduced*. Do not recycle fixed criticisms or demand a fresh rewrite when only minor wording remains.
- **Reviewer responses**: preserve reviewer/issue IDs and trace each point to a concrete manuscript change or reasoned clarification. Mark a change "completed" only after verifying it in the manuscript; proposed work stays proposed.
- **Edits**: a review-only request does not authorize editing. Present the revision scope first; once authorized, ground mechanism edits in local code if present, check new equations/rules for dimensional and lifecycle consistency, grep manuscript and figure sources when renaming terms, recheck abstract/intro/conclusion alignment, and run `paper_check.py` via [latex-verify.md](../paper-write/references/latex-verify.md) on LaTeX changes.
