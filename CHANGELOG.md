# skills

## 1.1.0

### Minor Changes

- Add `grimoire-help` as a pure natural-language router for the 9 Grimoire workflow orchestrators, and remove `disable-model-invocation` across the `grimoire-*` skill family so all Grimoire skills can be invoked automatically or routed through `grimoire-help`, with updated registries, bilingual READMEs, `grimoire-init` registration table, and static regression tests.

## 1.0.0

### Major Changes

- Separate durable Git-tracked knowledge (`CONTEXT.md` trimmed to glossary and non-obvious constraints, simplified `Active`/`Superseded`/`Deprecated` ADRs with code/enforcement/revisit anchors and Active-only `adr/INDEX.md`, and living capability `spec/`) from local ephemeral `ticket/` and `plans/` workspaces; defer ADR/glossary recording out of `grimoire-refine` by default and add lightweight post-change drift checks to `grimoire-loop` and `grimoire-refactor`; refocus `grimoire-tidy` on periodic Git-tracked knowledge health audits.

### Minor Changes

- Add four explicitly invoked Grimoire workflow coordinator skills: `grimoire-hotfix` (urgent minimal-diff incident/regression fixes with original-symptom verification), `grimoire-ship` (pre-commit/PR diff-scoped cleanup, verification, joint QA, and handoff summary), `grimoire-assess` (read-only pre-change impact, blast-radius, compatibility/rollback risk, and go/no-go assessment), and `grimoire-onboard` (read-only repository/subsystem onboarding brief and optional baseline capture), registered across `skills.sh.json`, `.claude-plugin/marketplace.json`, `grimoire-init`, bilingual READMEs, and static regression tests.
- Expand `Paper` skill audits with visual page-level and reference-style checks in `paper-figure`, placeholder triage and over-defensiveness checks in `paper-review`, and bullet-list, unreferenced figure-label, and citation-padded orphan-line checks in `paper-write/scripts/paper_check.py`.
- Slim core Grimoire skills, surface hard boundaries up front, extract conditional joint review/check guidance out of `grimoire-loop`, deduplicate LOC and map persistence references, add an explicit-only workflow routing table to `grimoire-init`, add read-only probe guidance to `grimoire-review`, add conditional `State & invariants` and `Spike / Compare` sections to `grimoire-plan`, clarify the `grimoire-plan` vs. `grimoire-slice` boundary, and add the redline evaluation suite (`tests/redline-evals.test.mjs`) with fixtures, guardrail assertions, and size-budget checks.

## 0.7.0

### Minor Changes

- eb96a33: Add `paper-figure` with bundled Matplotlib (`osdi.mplstyle`) and TikZ (`tikz-paper.tex`) templates for standalone figure creation and figure–prose alignment, bundle `paper_check.py` inside `paper-write/scripts/` for self-contained deterministic verification, and add missing surgical-edit, scope-confirmation, positive-boundary, and terminal-math conventions across the `Paper` skill group.
- 5dbb123: Add `.claude-plugin/marketplace.json` plugin groupings (`grimoire`, `paper`, `common`) for grouped batch installation via the `skills` CLI, and import the three English academic paper skills (`paper-research`, `paper-write`, `paper-review`) under the `Paper` group with registry sync tests and updated bilingual Quick Start docs.
- e0a5e4a: Add explicitly invoked retro for evidence-based agent correction and retrospectives across current or historical sessions, without host-specific scripts or automatic persistence.

### Patch Changes

- 33c8878: Guide grimoire-implement to compare extending an existing mechanism, application-layer composition, and a new general-purpose component before adding shared components. Choose by responsibility, contract, and current boundary value rather than consumer count, and explicitly trigger this guidance from Change boundaries.
- 991e9b5: Add a UI-only reference to grimoire-implement without changing non-UI workflows. For ambiguous visual requests, establish reference components, material mechanisms, and key states; use local previews when needed without requiring user confirmation for every UI change. Provide openable absolute paths for file previews or URLs for running previews, and distinguish automated rendering checks from native-window acceptance. Reuse existing design components and select state checks according to the changed risks.
- 9d8cf55: Prevent premature verification stops in grimoire-test after tool or command failures: distinguish blocked checks from runnable ones, try reasonable authorized alternatives, and continue unaffected checks. Reporting limitations does not excuse skipping feasible, authorized verification. Preserve permission boundaries and avoid retries without a plausible path forward. Runtime behavior remains unverified.

## 0.6.0

### Minor Changes

- b02be9c: Separate refactoring data ownership and define a shared coordination contract v1. Keep map storage v1, pin immutable source/owner results, and replace duplicated refactor ledgers with run schema v2 references. Preserve standalone and no-persistence use; require explicit legacy-state conversion and fresh integrated evidence. Add static contract checks and runtime-unverified handoff scenarios.

### Patch Changes

- Align static regression assertions with the current orchestration and persistence contracts, and add Record, Refine, and Map authorization checks. All 68 maintenance tests pass; three in-memory permission-rule mutations are detected. These checks do not establish agent runtime compliance.
- ed369ec: Prioritize architecture discovery using change frequency alongside coupling, navigation, state ownership, and testability signals. Replace comprehensive refactoring's fixed two-clean-pass gate with a mandatory first full-scope recheck and risk-driven follow-up; retain coverage and integrated acceptance requirements. Update bilingual guidance, static checks, and runtime-unverified evaluation scenarios.
- 20a9485: Explicitly allow model invocation of grimoire-spec and grimoire-slice. Create their artifact directories and missing parents on save without requiring grimoire-init or separate initialization approval, while preserving write restrictions and existing content.
- Require explicit knowledge-persistence authorization in grimoire-record and grimoire-refine: direct recording requests authorize their scope, while knowledge discovered during refinement remains unpersisted pending approval. Spec/ticket selection does not grant CONTEXT/ADR write permission. Separate grimoire-map navigation queries from map creation or updates: ordinary queries return source-backed results without writing map files; persistence requires an explicit map request, including under orchestration. Runtime behavior remains unverified.
- Make standalone grimoire-plan conversation-only by default and grimoire-check read-only by default; require explicit user authorization or an upstream execution contract for plan persistence and artifact status updates. Preview requests do not implicitly authorize plan or viewer file writes. Decouple grimoire-refine artifact delivery from knowledge persistence: report unsaved knowledge as Pending without blocking completed specs or other selected outputs unless persistence is explicitly required. Runtime behavior remains unverified.
- Standardize orchestration precedence across grimoire-implement, test, review, check, improve, simplify, map, plan, and debug with one shared sentence: the caller's execution contract takes precedence over each skill's standalone defaults. Remove redundant orchestration exceptions while retaining standalone defaults and task-specific boundaries. Runtime behavior remains unverified.
- Strengthen grimoire-simplify's subtract-before-adding and deep-module guidance. Judge simplification by reduced concepts and overall understanding cost rather than deleted lines; preserve meaningful boundaries and stop when further deletions offer no cognitive benefit. Add examples where modest LOC reduction is sufficient or extra implementation code reduces caller burden. Runtime behavior remains unverified.
- Add a joint review + check path to grimoire-loop that shares source evidence, preserves separate code-risk and intent assessments, and consolidates duplicate findings without requiring separate agents. Clarify the specialists' selection boundaries and preserve disabled stages, human gates, and evidence gaps. Add composition examples; runtime behavior remains unverified.
- Clarify only consequential decisions whose prerequisites are resolved. Delegate knowledge-store validation and consistency checks to grimoire-record while preserving grimoire-refine's turn-batched recording and pending-item gates.
- Strengthen grimoire-test fault-detection guidance: derive expectations independently of the implementation, verify important regressions fail for the relevant fault and pass with corrected behavior, and challenge coverage-only confidence with targeted mutations, fault injection, or counterexamples. Preserve execution/write permissions and report unverified detection without requiring test-first ordering or a full mutation-testing campaign.
- Restructure grimoire-loop into path selection (Direct / Structured / Orchestrated), execution contract, selected stages, and completion assessment. Keep simple tasks free of mandatory planning and preserve authorization, disabled-stage, human-gate, and evidence requirements in the main skill. Load detailed checkpoint, parallel handoff, and recovery guidance only when needed. Update static regressions and mark the revised routing scenarios as runtime-unverified.

## 0.5.0

### Minor Changes

- 8d743d8: Add grimoire-debug for adaptive, evidence-backed diagnosis and original-symptom verification without mandatory TDD or agent handoffs.

### Patch Changes

- dc33870: Batch refine recording within each user turn and keep only durable knowledge. Route simple loop tasks directly through implementation and targeted verification; retain independently selectable planning for reusable approaches, recovery, coordination, or explicit requests. Clarify specs as continuing requirements contracts and tickets as execution/handoff aids, with tidy retiring redundancy only after preserving requirements. Update bilingual guidance, static regressions, and bounded agent Eval evidence.
- 4ef038b: Strengthen review contract tracing and risk-condition checks, and check's source-first acceptance audit. Add blind evaluation cases for caller regressions, false blocking, and requirements missed by green tests.
- fcac7d5: Scale map, simplify, and refactor inspection to function, module, subsystem, or repository scope. Reserve two full-scope convergence passes for comprehensive refactoring. Remove the default LOC reduction target and require an explicit user quantified compression goal; prioritize understanding cost and preserve required acceptance gates. Update bilingual guidance, static regressions, and runtime-unverified scope scenarios.

## 0.4.0

### Minor Changes

- f4ee03a: Make Grimoire workflows risk-adaptive: clarify only material ambiguity, allow direct implementation from clear intent, use flexible ticket slicing, scale QA and tests to change risk, and treat plans and ADRs as revisable guidance backed by evidence.
- 49acdba: Add independently usable grimoire-map with versioned, incremental persistent evidence and grimoire-refactor for dependency-ordered, resumable repository-scale orchestration. Strengthen standalone improve/simplify with comprehensive coverage, coherent rewrites, integrated verification, and honest LOC/structural acceptance. Preserve test/review/check workflows while adding optional batch evidence and coordinator-owned status handoffs.
- ac7c040: add simplify skill to clean codebase

### Patch Changes

- c683d16: Restore explicit default skill composition: refine routes requirement, specification, ticket, and planning work to their owning skills; loop loads implement, test, review, and check for selected responsibilities. Preserve adaptive depth, ordering, direct inputs, and authorization boundaries, and pass specialist instructions to delegated QA.
- c683d16: Align skill references with evidence-led, adaptable workflows. Judge deviations and artifact status by verified requirements; preserve architectural decisions until retirement is evidenced. Replace rigid edge-case, seam, abstraction, testing, and knowledge-recording heuristics with contextual guidance. Clarify registration-block maintenance, scoped formatter selection, and commit staging/intent boundaries without adding mandatory workflow stages.
- 95b3b16: Align loop specialists with optional planning persistence and verification, remove the init prerequisite for plans, unify evidence and blocker thresholds, and define conservative artifact status transitions. Simplify skill instructions, consolidate loop composition/handoff/evidence rules without relocating them, and move batch-specific evidence guidance to conditional references. Replace QA phase-count tests with contract checks and cover loop specialists in static validation; register the previously omitted loop skill.
- ec3b954: Make grimoire-plan model-invoked and integrate persisted planning into grimoire-loop before authorized implementation, without routine human approval. Preserve standalone planning, plan reuse, revision history, and plan context for delegated checks. Make browser preview opt-in. End simple grimoire-refine work with a recommendation to use loop instead of generating a plan, and align related skill handoffs and bilingual documentation.
- 7883391: Treat the default 30% simplification target as aspirational while preserving explicitly required thresholds and two-pass refactor convergence. Propagate no-write/persistence permissions through refactoring skills, make improve HTML reports opt-in, and shorten overlapping workflows and references without changing map wire format. Correct simplification and architecture examples and add static authoring regressions.
- 5f0b42c: Fix grimoire-refine to coordinate clarify with synchronous automatic recording during discussion, recommend spec/slice by task complexity, and route simple work directly to plan. End refinement at slice or plan completion. Require downstream artifacts to consume settled knowledge and return knowledge gaps to discussion without inventing new decisions; align specialist handoffs and bilingual workflow documentation.

## 0.3.0

### Minor Changes

- d8a4641: improve the plan read exp via html file
- a09ceea: add check skill make code match the plan ticket or spec
- 815b2b1: add planner skill to generate a plan for ticket or user input
- db0309d: add unit-test skill
- 632ea35: update refine skill to give user advise
- b7cc3c0: add review skill
- d18b072: change the skill name
- 92edf0a: add loop skill to call other skill finish develop
- 46ed84c: add commit skill to auto commit code
- 09d04e9: add implement skill to write code

### Patch Changes

- 7c95ba4: fix the skill name
- 7741b29: update scribe and reporter to reduce the user confirm
- 62e14e0: require planner to draw a mermiad figure

## 0.2.0

### Minor Changes

- ed327e1: add grimoire-scribe skill that synthesizes context, ADRs, and repo structure into structured spec documents
- 4856823: add grimoire-scout skill that discusses with user, refines requirements, and updates project knowledge
- 99b9456: add grimoire-modeler skill to capture domain terminology and architecture decisions from conversations
- 9bd6112: add reporter skill to split a big spec
- 0fc21ca: add grimoire-interrogator skill to clear the design
- da3a32a: add bootstrap skill to setup grimoire
- 7c41ab3: add skill-forge skill to create other skill
