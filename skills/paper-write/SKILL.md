---
name: paper-write
description: Use when planning paper sections, cutting structural bloat, trimming to a page budget, or drafting, rewriting, and polishing English academic manuscripts (tuned for CS systems papers)—fixing long sentences, AI-sounding wording or formulaic transitions, algorithm prose walkthroughs, orphan lines, and LaTeX/BibTeX verification. For research framing or experiment design use paper-research; for figures, tables, or algorithm layout use paper-figure; for PC-style critique use paper-review.
---

# Paper Writing (Structure -> Prose -> Verify)

Write lean, argument-driven, idiomatic academic English.

- **Read context before editing**: inspect the target passage plus the paper's title, abstract, terminology, macro, and citation conventions so revisions stay anchored to the main claim. If an existing paper record (e.g., `research-framing.md`) is present, read it first and update it in place only when structural or claim-level decisions change and file writes are permitted (no-write instructions suspend record updates); never create a new record unless requested.
- **Edit authorization**: proceed directly when the user specifies target files or sections and edit intent; confirm scope and edit depth first only for open-ended requests or discussion-only turns. Make surgical edits and leave sound sentences untouched.
- **Route by request** (skip earlier stages when not needed):
  - *Whole section, unfocused draft, or structural rework* -> start at **1. Structure** (give a compact one-line-per-paragraph map first and confirm before rewriting, unless the user explicitly asked to apply edits directly).
  - *Named passage, paragraph-by-paragraph polish, or standalone English text* -> start at **2. Prose** (in paragraph-by-paragraph review, approval advances to the next unit; corrections revise only the affected unit).
  - *Any edit to `.tex` or `.bib` files* -> finish with **3. Verify** (prose rules apply to any English manuscript; `latex-verify.md` and `paper_check.py` apply to LaTeX/BibTeX).

## 1. Structure (cut bloat before polishing sentences)

When a draft feels wordy or unfocused, **delete, merge, or move paragraphs first**—sentence polishing cannot fix structural bloat.

- **One paragraph, one job**: advance one step of `core problem -> key insight -> how the design exploits it -> what results establish`. Explain each concept once; later mentions back-reference briefly.
- **Spend space on the contribution**: compress routine background and avoid equal-length module walkthroughs or arbitrary counts. Open each design block with the *decision, innovation, or takeaway*, not an implementation trick.
- **Keep section boundaries sharp**:
  - *Abstract*: `context -> gap -> key insight -> mechanism -> headline numbers + comparison baseline` (self-contained, no ungrounded claims).
  - *Introduction*: concrete problem, key insight, how the design uses it, headline results + comparison scope (leave out parameter inventories, traces, ablations).
  - *Background & Motivation*: minimum mechanisms/observations diagnosing the gap (at most one primary scale anchor and one quantitative example per point; a post-fix speedup alone does not diagnose a gap).
  - *Methods / Design*: inputs, outputs, architecture, and real module interactions first; then decisive mechanisms. Walk through algorithms stage-by-stage using verified compiled line numbers and explain *why* each stage is needed, rather than narrating data-structure mechanics (push/pop/tie-breakers).
  - *Evaluation*: **Takeaway -> key metric -> mechanism ("why")** per subsection; costs, ablations, boundaries (when trimming for a page budget, cut redundant bar values before causal analysis).
  - *Related Work*: group prior work by technical axis or assumption rather than a paper-by-paper laundry list; state each approach's tradeoff and exact gap relative to this work fairly.
- **Spine & sync**: test each paragraph's core sentence in order for unbroken logic; distinguish body page limits (excluding references) from total pages; mark unimplemented deltas explicitly in Implementation; default to continuous prose over bulleted lists in narrative sections unless requested.

## 2. Prose (direct, varied systems English)

- **One main idea per sentence, varied rhythm**: use 15-25 words as a baseline, but vary sentence length—mix crisp 6-12 word takeaways with clean 26-32 word contrast or causal sentences so prose feels neither bloated nor choppy. Split stacked clauses, chained semicolons/colons, and nested parentheticals.
- **Concrete subject, direct verb**: name who does what and under what condition before abstractions—avoid vague back-references such as "the former / the latter." Prefer positive cause-effect statements over negated conditions (`only when ... not ...`), and frame evaluation boundaries positively by stating which workload properties and constraints are modeled rather than apologizing for not being a production cluster. Move rationale or timing to a separate sentence instead of trailing participial clauses (`..., thereby enabling...`, `..., which in turn...`).
- **Plain, standard vocabulary**: avoid rare, literary, or AI-favored words (*utilize/leverage* -> *use*; *facilitate/empower* -> *allow/support*; *ameliorate/alleviate/mitigate* -> *reduce/avoid/cut*; *exacerbate* -> *worsen/increase*; *elucidate/delineate* -> *explain/show*; *necessitate* -> *require*; delete *paradigm/multifaceted/overarching/holistic/delve/seamless*). Fix calques and abstract headings (*weight delivery* -> *weight loading*; *Memory Management Needs* -> *Memory Bottlenecks in X*).
- **Anti-template cadence & consistency**: keep explanatory text in main prose (reserve parentheses for citations/labels). Put discourse markers (*However,*, *Instead,*, *Therefore,*, *Thus,*) at sentence start, but avoid ending consecutive paragraphs with formulaic *Thus / Therefore / As a result* sign-offs. Limit repetitive *not X, but Y* / *rather than* antitheses and cookie-cutter ultra-short declarative openers across consecutive subsections. Keep technical terms consistent, and keep English manuscripts in English even when discussing in Chinese.
- **Formulas & symbols**: state a formula's intent in plain prose before showing it, define each symbol's meaning and origin on first use, replace one-off subscripted symbols with prose, and grep for stale symbols after removing an equation.
- **Evidence honesty**: never invent numbers, guess experimental settings (inspect experiment scripts or data when uncertain), or strengthen causal claims. Preserve baseline action, metric, denominator, conditions, and like-for-like units when shortening comparisons; name both regimes in "from X to Y" shifts; never label simulation or replay as hardware measurement.

### Quick before/after

- *Before*: By leveraging a unified scheduling abstraction that jointly considers memory pressure and communication overhead across heterogeneous workers, our system facilitates higher throughput while mitigating tail latency under bursty workloads, thereby outperforming existing static approaches.
- *After*: Our scheduler balances memory pressure and communication cost across heterogeneous workers. Under bursty loads, this raises throughput and cuts tail latency compared with static placement.

## 3. Verify & deliver

- **Strict scope & concise delivery**: deliver one finished version with a brief summary of material changes (keep self-critique internal unless asked). Stay strictly within authorized files—flag drift in out-of-scope sections instead of editing silently. For pure style/rhythm passes, report any line/page-budget shift and confirm no technical facts or terms were dropped.
- **LaTeX & BibTeX checks**: when editing `.tex` or `.bib` files, read [references/latex-verify.md](references/latex-verify.md) and run the relevant [scripts/paper_check.py](scripts/paper_check.py) checks (`prose` and `refs` for `.tex`, `refs` for `.bib`, plus `log` and `layout` when compiling PDFs). Report what was actually compiled and checked, and mark unrun or tool-blocked checks `unverified`.
- **Handoffs**: hand off figures, tables, and algorithm layout to `paper-figure`, missing research mechanisms or experiments to `paper-research`, and PC-style critique to `paper-review`.
