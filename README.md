# 🔮 Grimoire Skills

<div align="center">

> *"Predictable execution, one skill at a time."* ✨

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg?style=flat-square)](./LICENSE)

</div>

---

## 📦 What is this?

**Grimoire Skills** is a discipline system for AI coding agents — not just prompts, but structured playbooks with completion criteria, scope boundaries, and invocation rules.

Most agent skill collections are flat prompt libraries: "Here's a prompt for X, here's one for Y." They rely on the model to guess when and how to apply them. Grimoire Skills are different:

- **Two invocation modes** — Some skills activate automatically (model-invoked), others wait for your explicit request (user-invoked). The agent doesn't guess; it follows the mode.
- **Surgical scope** — Every skill explicitly defines what it does *and* what it doesn't do. No scope creep.
- **Observable completion** — Every step ends with a checkable condition. You know when it's done.
- **Progressive disclosure** — The core workflow fits in one file. Deep knowledge lives in `references/`, loaded only when needed.
- **Risk-scaled composition** — Skills work independently or compose according to task size; the pipeline is a toolbox, not a mandatory ceremony.

> The goal is balanced predictability: equivalent constraints should produce equivalent quality without charging simple tasks the cost of a complex workflow.

---

## ✨ Features

| Feature                      | What it means                                                                 | Why it matters                                         |
| ---------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------ |
| 🎯 **Two invocation modes**   | Users can invoke explicitly; models select skills by risk                     | Avoids accidental full-workflow activation             |
| 🚦 **Verifiable outcomes**    | Important results have checkable evidence                                     | Prevents premature completion without mechanical steps |
| 📐 **Elastic boundaries**     | Skills have a primary responsibility but may perform authorized adjacent work | Reduces unnecessary hand-offs                          |
| 🗺️ **On-demand context**      | Load only context and references needed for the current decision              | Preserves context capacity                             |
| 🌲 **Targeted clarification** | Ask only blocking questions that materially change direction                  | Maintains execution momentum                           |
| 🔄 **Adaptive QA**            | Verify small changes directly; use full parallel QA for high-risk work        | Spends effort where risk exists                        |
| ✂️ **Flexible slicing**       | Prefer value slices while supporting migration, enabling, and component work  | Avoids artificial layers and dependencies              |
| 🔨 **Skill Forge**            | Create, review, and prune skills                                              | Improves instruction signal density                    |
| 📂 **Auto bootstrap**         | Create the `.grimoire/` knowledge directory when useful                       | Keeps project knowledge optional                       |
| 🏷️ **Changeset ready**        | Version skills with changesets                                                | Supports audit and rollback                            |

---

## 🚀 Quick Start

```bash
# Interactive grouped install (toggle "Grimoire", "Paper", or "Common" to batch-select)
pnpx skills@latest add wangjq4214/skills

# Batch install all Grimoire skills
pnpx skills@latest add wangjq4214/skills --skill "grimoire-*"

# Batch install Paper skills
pnpx skills@latest add wangjq4214/skills --skill "paper-*"

# Batch install Common skills
pnpx skills@latest add wangjq4214/skills --skill commit skill-forge
```

> 💡 Every skill can be used independently. You do not need to complete the whole Grimoire pipeline first.

### How to use

Describe the outcome directly; invoke a specific skill when you need its artifact or workflow:

```bash
# Small change: implement directly and run relevant tests
Fix duplicate submission on the login button and verify it

# High-risk feature: design first, then run full QA
Use grimoire-spec to design the account migration

# Verification only
Run grimoire-loop and scale checks to risk
```

### Adaptive workflows

Choose the smallest sufficient path:

```text
Refine discussion        clarify + turn-batched durable record
Simple task              → settled handoff → recommend loop → end
Contract / decomposition → user-selected spec → recommend loop → end
                         → user-selected [spec →] slice → recommend loop → end
Loop with planning need  plan → implement → test → review + check → assess ↺
Simple loop / direct     implement → targeted verification
Existing spec/tickets    enter at the next useful stage
```

[Refine](./skills/grimoire-refine/SKILL.md) coordinates clarify, batches related settled knowledge within each user turn, and records only information with lasting value for later tasks before a pause or artifact handoff. No qualifying delta means no record call. It recommends spec/slice when they add value; simple tasks end with a settled handoff and a recommendation to use loop, not a generated plan. Artifact stages consume settled knowledge and return gaps to discussion rather than inventing knowledge. [Loop](./skills/grimoire-loop/SKILL.md) accepts conversation, spec, tickets, or an existing plan. Clear, bounded, reversible work without recovery or handoff needs goes directly to implement and targeted verification, without a Plan. When sequencing, recovery, coordination, or consequential decisions justify planning—or the user requests it—loop saves or updates a plan in `.grimoire/plans/`. Stages and persistence remain independently selectable; conversation-only planning creates no files. Saving a plan creates only missing plan directories, without requiring init or changing registration/Git configuration. Load and apply selected skills; inline execution is valid.

`clarify` owns requirements discussion; `record` persists durable context and decisions. A `spec` is a requirements contract worth maintaining beyond execution; `slice` produces tickets for multi-step execution and handoff, not a permanent task diary. After work completes, explicitly invoke [tidy](./skills/grimoire-tidy/SKILL.md) to retire redundant documents only after still-relevant requirements and active-work continuity survive in verified sources. Keep a useful spec; do not move it merely to delete it. Loop composes plan when useful, implement for production changes, test for test work, review for code risks, and check for intent alignment. Plan remains directly invocable for plan-only work. Browser preview and its server are prepared only on user request.

Direct specialist entry remains available for narrower requests. Scale depth to risk while preserving selected deliverables and verification. Composition respects authorized scope and host invocation rules; discussion does not authorize implementation.

### Repository-scale refactoring

`map`, `improve`, and `simplify` each work independently. Select `refactor` for coordination: persistent map → multi-lens discovery → one dependency-ordered plan → implementation waves → test/review/check on the integrated tree → rescan and acceptance. Independent writers may use subagents/worktrees when authorized; serial execution remains supported.

The shared [coordination contract v1](./skills/grimoire-map/references/coordination-contract.md) separates ownership: map holds source evidence and navigation; improve/simplify hold their own analyses and recommendations; check executors hold results; refactor holds only cross-stage scheduling and acceptance. Run schema v2 pins owner records instead of copying their ledgers. Map storage remains v1; legacy run/analysis state requires explicit conversion and revalidation.

When persistence is allowed, maps live in `.grimoire/map/index.json` and per-module snapshot shards, and refactoring progress lives under `.grimoire/refactor/<run-id>/`. Maps retain source hashes, freshness, coverage, and evidence; they are navigation caches, not proof of behavior. Explicit no-write requests keep observations and reports inline. Scale scanning to the task: function plus necessary callers; module internals plus adjacent dependencies; full specified subsystem plus external seams; or every first-party module and seam for deep whole-repository refactoring. Bounded work rechecks affected paths; comprehensive refactoring requires a first full-scope recheck, with a second pass when actionable findings or high cross-module risk warrant it. Optimize understanding cost, with no default LOC reduction target; use LOC as a target only for an explicit user-specified quantified compression goal. Only explicitly required numeric thresholds are hard gates. Improve reports default to concise text/Markdown; HTML is opt-in.

```text
Use grimoire-map to map this repository and persist the results.
Use grimoire-simplify to flatten this function without changing behavior.
Use grimoire-refactor to comprehensively simplify this repository; use parallel subagents and worktrees.
```

Maintainers: `pnpm test` (or `pnpm run test:skills` / `node --test tests/*.test.mjs`) runs the maintenance suite, including metadata, local references, registry entries, JSON examples, init Git behavior, and explicit loop/QA contract checks. Skill text checks and scenario walkthroughs do not prove end-to-end agent compliance. See [loop routing Eval](./tests/loop-acceptance.md) for disposable-project agent runs and evidence limits.

---

## 🗂️ Skills

Grimoire Skills are divided into two invocation modes:

- 👤 **User-invoked** — You explicitly request these skills. Ideal for design-time workflows that require conscious intent.
- 🤖 **Model-invoked** — The agent automatically detects when to use these skills. No explicit user command needed.

---

### 👤 User-invoked

These skills require explicit user selection. They have `disable-model-invocation: true`.

| Skill                                                      | Description                                                             |
| ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| 🔨 **[skill-forge](./skills/skill-forge/SKILL.md)**         | Create, review, and prune agent skills                                  |
| 📦 **[grimoire-init](./skills/grimoire-init/SKILL.md)**     | Bootstrap optional `.grimoire` project knowledge                        |
| 🧺 **[grimoire-tidy](./skills/grimoire-tidy/SKILL.md)**     | Consolidate knowledge and retire redundant specs/tickets while preserving active work contracts     |
| 🔎 **[grimoire-retro](./skills/grimoire-retro/SKILL.md)**   | Investigate agent mistakes and retrospect on current or historical sessions; host-independent and read-only by default |
| 🗣️ **[grimoire-refine](./skills/grimoire-refine/SKILL.md)** | Coordinate clarification, context persistence, specs, tickets, and execution handoff |
| 🔄 **[grimoire-loop](./skills/grimoire-loop/SKILL.md)**     | Coordinate implementation and QA; plan only when useful or requested |
| 🧩 **[grimoire-refactor](./skills/grimoire-refactor/SKILL.md)** | Coordinate large refactoring through dependency-ordered batches and integrated acceptance |
| ✍️ **[commit](./skills/commit/SKILL.md)**                   | Prepare and execute an approved Conventional Commit                     |

---

### 🤖 Model-invoked

These skills may be selected by the model when relevant, or invoked explicitly by the user. Automatic selection does not authorize changes outside the user's request or force the rest of the pipeline.

| Skill                                                            | Description                                                           |
| ---------------------------------------------------------------- | --------------------------------------------------------------------- |
| 🔍 **[grimoire-clarify](./skills/grimoire-clarify/SKILL.md)**     | Resolve only material blocking ambiguity                              |
| 🧠 **[grimoire-record](./skills/grimoire-record/SKILL.md)**       | Maintain durable project terminology and decisions                    |
| 📝 **[grimoire-spec](./skills/grimoire-spec/SKILL.md)**     | Produce proportionate specs from requirements and relevant context      |
| ✂️ **[grimoire-slice](./skills/grimoire-slice/SKILL.md)**   | Decompose requirements into coherent value or enabling tickets          |
| 🗺️ **[grimoire-plan](./skills/grimoire-plan/SKILL.md)** | Create revisable plans when needed, standalone or within loop |
| 🐛 **[grimoire-debug](./skills/grimoire-debug/SKILL.md)** | Reproduce and diagnose failures with adaptive depth and causal evidence |
| ⚙️ **[grimoire-implement](./skills/grimoire-implement/SKILL.md)** | Implement from a clear plan, ticket, spec, or conversation            |
| ✅ **[grimoire-check](./skills/grimoire-check/SKILL.md)**         | Audit behavior against intent, criteria, artifacts, and evidence      |
| 📋 **[grimoire-review](./skills/grimoire-review/SKILL.md)**       | Review with evidence-backed severity and confidence                   |
| 🧪 **[grimoire-test](./skills/grimoire-test/SKILL.md)**           | Write proportionate tests using appropriate structures and boundaries |
| 🧭 **[grimoire-map](./skills/grimoire-map/SKILL.md)** | Persist and incrementally refresh an evidence-backed codebase map |
| 🏗️ **[grimoire-improve](./skills/grimoire-improve/SKILL.md)** | Audit structure and implement authorized responsibility improvements |
| 🧹 **[grimoire-simplify](./skills/grimoire-simplify/SKILL.md)** | Simplify behavior-preserving code from one function to a repository |
| 🔬 **[paper-research](./skills/paper-research/SKILL.md)** | Frame research questions, design methods, and plan discriminating experiments |
| ✍️ **[paper-write](./skills/paper-write/SKILL.md)** | Structure, draft, tighten, and verify English academic manuscripts |
| 📊 **[paper-figure](./skills/paper-figure/SKILL.md)** | Design, style, and audit conference-grade paper figures, tables, and algorithms |
| 🧑‍⚖️ **[paper-review](./skills/paper-review/SKILL.md)** | Critique papers like a conference PC reviewer and drive revisions/rebuttals |

---

## 🎨 Design Philosophy

| Principle                    | Meaning                                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| 🥇 **One source of truth**    | Every rule defined once, referenced everywhere. No duplication, no drift.                                 |
| 🚦 **Observable completion**  | Every step ends with a condition the agent can check. Not "done when it feels right."                     |
| 📐 **Coherent boundaries**    | Keep work together when it shares intent, risk, and verification; split when separation reduces coupling. |
| 🧹 **Ruthless pruning**       | If it doesn't shape execution, it doesn't stay. Documentation is not a feature.                           |
| 🗺️ **Progressive disclosure** | Essentials inline, deep dives in `references/`. Loaded on demand, not by default.                         |
| 🎮 **Invocation ownership**   | The skill declares who invokes it — the model or the user. Neither side guesses.                          |

---

## 📜 License

Apache-2.0 © 2025 — See [LICENSE](./LICENSE) for full terms.

---

<div align="center">

Made with 🧠 + ❤️ for the Pi Coding Agent

🌟 **[Star this repo](https://github.com/your-org/grimoire-skills)** to show some love!

</div>
