---
name: paper-write
description: Use when planning sections or paragraphs, cutting structural bloat, or drafting, rewriting, shortening, and polishing English academic manuscripts (introductions, abstracts, methods, evaluation, conclusions, and LaTeX/BibTeX verification)—including fixing long sentences, obscure vocabulary, second-order AI cadence, and orphan lines. For formulating research questions, methods, or experiments use paper-research; for figures, TikZ diagrams, tables, or algorithm blocks use paper-figure; for conference critique use paper-review.
---

# Paper Writing (Structure → Prose → Verify)

Write lean, argument-driven, idiomatic academic English. Read the target passage plus the paper's title, abstract, terminology, macro, and citation conventions before editing so revisions stay anchored to the main claim. Confirm target sections and edit depth before modifying manuscript files, and make surgical, minimal edits—leave sound sentences untouched. Apply [the paper record protocol](../paper-research/references/paper-record.md) when structural or claim-level decisions change (skip for standalone wording/layout passes); discussion alone does not authorize manuscript edits. In terminal replies, use plain ASCII notation (`T_best`, `<=`) rather than complex LaTeX math blocks; reserve full LaTeX formulas for `.tex`/`.typ` files.

Route by request—skip earlier stages when not needed:
- **Whole section, unfocused draft, or structural rework** → start at **1. Structure** (give a compact one-line-per-paragraph map first; get approval before rewriting).
- **Named passage, paragraph-by-paragraph polish, or standalone English text** → start at **2. Prose** (in paragraph-by-paragraph review, approval advances to the next unit; corrections revise only the affected unit).
- **Any edit to `.tex`, `.bib`, or `fig/` files** → always finish with **3. Verify**.

## 1. Structure (cut bloat before polishing sentences)

When a draft feels wordy or unfocused, **delete, merge, or move paragraphs first**—sentence polishing cannot fix structural bloat.

- **One paragraph, one job**: advance one step of `core problem → key insight → how the design exploits it → what results establish`. Explain each concept once; later mentions back-reference briefly.
- **Spend space on the contribution**: compress routine background and avoid equal-length module walkthroughs or arbitrary counts. Open each design block with the *decision, innovation, or takeaway*, not an implementation trick.
- **Keep section boundaries sharp**:
  - **Introduction**: concrete problem, key insight, how the design uses it, headline results + comparison scope (leave out parameter inventories, traces, ablations).
  - **Background & Motivation**: minimum mechanisms/observations diagnosing the gap (at most one primary scale anchor and one quantitative example per point; a post-fix speedup alone does not diagnose a gap).
  - **Methods / Design**: inputs, outputs, architecture, and real module interactions first; then decisive mechanisms (no push/pop narration or invented dependencies).
  - **Evaluation**: **Takeaway → key metric → mechanism ("why")** per subsection; costs, ablations, boundaries (when trimming for a page budget, cut redundant bar values before causal analysis).
- **Spine & sync**: test the core sentence of each paragraph in order for unbroken logic; distinguish body page limits (excluding references) from total pages; mark unimplemented deltas explicitly in Implementation; default to continuous prose over bulleted lists in narrative sections unless requested.

## 2. Prose (direct, varied systems English)

- **One main idea per sentence, varied rhythm**: use 15–25 words as a baseline, but intentionally vary sentence length—mix occasional crisp 6–12 word takeaways with clean 26–32 word contrast or causal sentences so prose feels neither bloated nor choppy. Split stacked clauses, chained colons/semicolons, and nested parentheticals.
- **Concrete subject, direct verb**: name who does what and under what condition before abstractions—avoid vague back-references such as "the former / the latter." Prefer positive cause–effect statements over negated conditions (`only when ... not ...`), and frame testbed/evaluation boundaries positively by stating which workload properties and constraints are modeled rather than apologizing for not being a full production cluster. Move rationale or timing to a separate sentence instead of trailing participial clauses (`..., thereby enabling...`, `..., which in turn...`).
- **Plain, standard vocabulary**: avoid rare, literary, or AI-favored words (*utilize/leverage* → *use*; *facilitate/empower* → *allow/support*; *ameliorate/alleviate/mitigate* → *reduce/avoid/cut*; *exacerbate* → *worsen/increase*; *elucidate/delineate* → *explain/show*; *necessitate* → *require*; delete *paradigm/multifaceted/overarching/holistic*). Fix calques and abstract headings (*weight delivery* → *weight loading*; *Memory Management Needs* → *Memory Bottlenecks in X*).
- **Anti-template cadence & consistency**: keep explanatory text in main prose (reserve parentheses for citations/labels). Put discourse markers (*However,*, *Instead,*, *Therefore,*, *Thus,*) at sentence start, but avoid ending consecutive paragraphs with formulaic *Thus / Therefore / As a result* sign-offs. Limit repetitive *not X, but Y* / *rather than* antitheses and cookie-cutter ultra-short declarative openers across consecutive subsections. State a takeaway before supporting numbers, keep technical terms consistent, and keep English manuscripts in English even when discussing in Chinese.
- **Math & evidence honesty**: state a formula's intent in plain prose before showing it, define each symbol's meaning and origin on first use, replace one-off subscripted symbols with prose, and grep for stale symbols after removing an equation. Never invent numbers, guess experimental settings (inspect experiment scripts or data when uncertain), or strengthen causal claims; preserve baseline action, metric, denominator, conditions, and like-for-like units when shortening comparisons; name both regimes in "from X to Y" shifts; never label simulation/replay as hardware measurement.

### Quick before/after

- *Before*: By leveraging a unified scheduling abstraction that jointly considers memory pressure and communication overhead across heterogeneous workers, our system facilitates higher throughput while mitigating tail latency under bursty workloads, thereby outperforming existing static approaches.
- *After*: Our scheduler balances memory pressure and communication cost across heterogeneous workers. Under bursty loads, this raises throughput and cuts tail latency compared with static placement.

## 3. Verify & deliver

- **Strict scope & concise delivery**: deliver one finished version with a brief summary of material changes (keep self-critique internal unless asked). Stay strictly within authorized files—flag drift in out-of-scope sections instead of editing silently. For pure style/rhythm passes, report any line/page-budget shift and confirm no technical facts or terms were dropped.
- **Deterministic checks & references**:
  - When editing `.tex` or `.bib` files, read [references/latex-verify.md](references/latex-verify.md) and run [scripts/paper_check.py](scripts/paper_check.py) (`prose`, `refs`, and `layout` on the compiled PDF). Report what was actually compiled and checked.
  - When designing, styling, or auditing figures, tables, or algorithm blocks, hand off to [paper-figure](../paper-figure/SKILL.md).
- If a problem turns out to be a missing research mechanism or experiment, hand off to [paper-research](../paper-research/SKILL.md); for independent PC critique, hand off to [paper-review](../paper-review/SKILL.md).
