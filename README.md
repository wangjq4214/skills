# 🔮 Agent Skills

<div align="center">

> *Structured playbooks for AI coding & research agents — predictable execution, one skill at a time.*

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg?style=flat-square)](./LICENSE)

**English** | [简体中文](./README_zh.md)

</div>

---

## 📦 Overview

This repository is a curated collection of structured skills for AI agents — covering **software engineering workflows (Grimoire)**, **English academic paper authoring (Paper, tuned for CS systems venues)**, and **everyday standalone utilities (Common)**.

Unlike flat prompt libraries that leave the model guessing when and how to apply instructions, every skill here follows five core principles:

- **Explicit invocation ownership** — Every skill declares whether it is `👤 User` (explicitly requested via `disable-model-invocation: true`) or `🤖 Auto` (selected by the agent when relevant, or invoked directly).
- **Clear scope boundaries** — Each skill defines what it owns and what it explicitly does not do, preventing silent scope creep.
- **Verifiable outcomes** — Steps end with observable evidence rather than "done when it feels right."
- **Risk-scaled composition** — Every skill works standalone; compose them into heavier workflows only when task risk warrants it.
- **Progressive disclosure** — Core instructions stay concise in `SKILL.md`; deep references, templates, and scripts live in `references/`, `assets/`, and `scripts/` and load on demand.

---

## 🚀 Quick Start

### Skill Suites

| Suite | Skills | Focus |
| --- | :---: | --- |
| 🔮 **Grimoire** | 24 | End-to-end software engineering: refinement, specs, slicing, planning, debugging, implementation, QA, and repo-scale refactoring |
| 📄 **Paper** | 4 | English academic paper lifecycle (tuned for CS systems conferences): research framing, manuscript drafting & LaTeX verification, two-column conference figures/tables, and PC-style review & rebuttal |
| 🧰 **Common** | 3 | Standalone daily utilities: Conventional Commits, agent retrospectives, and skill authoring/auditing |

### Install

**Via [skills.sh](https://skills.sh) CLI:**

```bash
# Interactive grouped install (toggle "Grimoire", "Paper", or "Common" to batch-select)
pnpx skills@latest add wangjq4214/skills

# Batch install by suite
pnpx skills@latest add wangjq4214/skills --skill "grimoire-*"
pnpx skills@latest add wangjq4214/skills --skill "paper-*"
pnpx skills@latest add wangjq4214/skills --skill commit retro skill-forge
```

**Via Claude Code Plugin Marketplace:**

This repository includes [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json) exposing three plugins (`grimoire`, `paper`, `common`) from `wangjq4214/skills`.

> 💡 Every skill works independently — you never have to adopt an entire suite or run a full pipeline for a simple task.

### Everyday Usage

Describe your goal directly, or name a specific skill when you want its workflow or artifact:

```text
# Small fix — no ceremony, implement and verify directly
Fix duplicate submission on the login button and verify it.

# High-risk feature — refine requirements first, then run coordinated QA
Use grimoire-refine to clarify the account migration and decide whether we need a spec.
Run grimoire-loop on the migration spec and scale verification to risk.

# Repository-scale refactoring — map, analyze, and refactor in waves
Use grimoire-map to map this repository and persist the results.
Use grimoire-refactor to simplify this subsystem without changing behavior.

# Academic paper — from research framing to rebuttal
Use paper-research to tighten the research question and design discriminating experiments.
Use paper-review to critique our introduction as a conference PC reviewer.
```

---

## 🧭 Workflows

### Adaptive Engineering Delivery (`Grimoire`)

Choose the smallest path that fits the risk:

```text
Onboarding     grimoire-onboard → map (flows & commands) → improve (read-only hazards) → optional init / record

Pre-change     grimoire-assess  → clarify → map (blast radius) → improve + review (read-only) → go/no-go

Discussion     grimoire-refine  →  clarify (+ candidate glossary/ADR in handoff)
  ├─ Simple task          → settled handoff → recommend grimoire-loop
  └─ Contract / multi-step → optional living grimoire-spec / local grimoire-slice → recommend grimoire-loop

Execution      grimoire-loop
  ├─ Simple / reversible  → implement → targeted verification → drift check
  └─ Complex / multi-step → plan → implement → test → review + check → assess ↺ → drift check / record

Hotfix         grimoire-hotfix  → debug → map (blast radius) → minimal implement + test → review + check → drift check

Optimize       grimoire-optimize → baseline + profile (optional debug) → single-variable implement + test (keep/revert) → review + check → drift check

Ship           grimoire-ship    → diff-scoped simplify → test → review + check → drift check → summary / commit

Health audit   grimoire-tidy    → periodic audit of stale ADRs, adr/INDEX.md, CONTEXT, and legacy docs
```

- [grimoire-help](./skills/grimoire-help/SKILL.md) inspects conversation and read-only workspace context to recommend or route to the matching Grimoire workflow orchestrator (or list available workflows) without performing task work itself.
- [grimoire-onboard](./skills/grimoire-onboard/SKILL.md) builds a source-backed mental model of an unfamiliar repo or subsystem (flows, commands, hazards, doc drift) with optional `.grimoire/` baseline capture.
- [grimoire-assess](./skills/grimoire-assess/SKILL.md) evaluates high-risk changes before edits via read-only blast-radius tracing, structural/compatibility review, and a go/no-go recommendation.
- [grimoire-refine](./skills/grimoire-refine/SKILL.md) coordinates requirements discussion (`clarify`), passes candidate glossary/ADR items in the handoff (recording immediately only when explicitly requested), and optionally hands off to living `spec` / local `slice`.
- [grimoire-loop](./skills/grimoire-loop/SKILL.md) accepts conversation, specs, tickets, or existing plans, creating a local plan in `.grimoire/plans/` only when sequencing, recovery, or explicit request justifies it, and ends with a lightweight knowledge drift check.
- [grimoire-hotfix](./skills/grimoire-hotfix/SKILL.md) coordinates urgent incident and regression patches with causal diagnosis before edits, bounded blast-radius checks, minimal reversible diffs, and original-symptom verification.
- [grimoire-optimize](./skills/grimoire-optimize/SKILL.md) coordinates metric-driven performance optimization via measured baselines, profiling, single-variable keep-or-revert iterations, secondary-metric guardrails, and joint QA.
- [grimoire-ship](./skills/grimoire-ship/SKILL.md) prepares existing working-tree or branch changes for commit/PR with diff-scoped cleanup, test verification, joint QA, knowledge drift check, and an evidence-backed summary.
- [grimoire-tidy](./skills/grimoire-tidy/SKILL.md) performs periodic health audits on Git-tracked `.grimoire/` knowledge (stale/unanchored ADRs, `adr/INDEX.md` sync, bloated `CONTEXT.md`, legacy numbered specs/tracked tickets) without touching local untracked tickets/plans.
- Narrower tasks can invoke specialist skills (`grimoire-debug`, `grimoire-implement`, `grimoire-test`, `grimoire-review`, `grimoire-check`) directly without starting a coordinator.

### Repository-Scale Refactoring (`Grimoire`)

`grimoire-map`, `grimoire-improve`, and `grimoire-simplify` each work standalone. Use [grimoire-refactor](./skills/grimoire-refactor/SKILL.md) to orchestrate them end to end:

```text
map (evidence & navigation) → improve / simplify (multi-lens discovery)
  → single dependency-ordered plan → implementation waves
  → integrated test / review / check → rescan & acceptance
```

- Ownership boundaries, persistence schemas (`.grimoire/map/`, `.grimoire/refactor/<run-id>/`), and no-write/parallel-worktree rules are defined in [coordination-contract.md](./skills/grimoire-map/references/coordination-contract.md).
- Refactoring optimizes comprehension and maintainability with no default LOC reduction target; numeric thresholds apply only when explicitly requested.

### Academic Paper Lifecycle (`Paper`, CS Systems Focus)

```text
paper-research  →  paper-write  +  paper-figure  →  paper-review
(framing, method,   (structure,     (Matplotlib/     (PC critique,
 experiments)        prose, LaTeX)   TikZ, tables)    revisions, rebuttal)
```

- Includes bundled conference styling assets ([`osdi.mplstyle`](./skills/paper-figure/assets/osdi.mplstyle), [`tikz-paper.tex`](./skills/paper-figure/assets/tikz-paper.tex)) and a manuscript verification script ([`paper_check.py`](./skills/paper-write/scripts/paper_check.py)).

---

## 🗂️ Skills Catalog

Invocation modes:
- `👤 User` — Explicitly invoked by the user (`disable-model-invocation: true`).
- `🤖 Auto` — Selected automatically by the agent when relevant, or invoked explicitly by the user.

### 🔮 Grimoire

| Skill | Mode | Area | Description |
| --- | :---: | --- | --- |
| 🧭 **[grimoire-help](./skills/grimoire-help/SKILL.md)** | `🤖 Auto` | Routing | Inspect context to recommend or route to the right Grimoire orchestrator (or list workflows) |
| 📦 **[grimoire-init](./skills/grimoire-init/SKILL.md)** | `🤖 Auto` | Setup | Bootstrap `.grimoire/` durable knowledge store (`CONTEXT`, `adr/`, `spec/`) and agent registration |
| 🧭 **[grimoire-onboard](./skills/grimoire-onboard/SKILL.md)** | `🤖 Auto` | Setup | Read-only repo/subsystem onboarding: entry points, flows, commands, hazards, and optional `.grimoire/` baseline |
| 🧺 **[grimoire-tidy](./skills/grimoire-tidy/SKILL.md)** | `🤖 Auto` | Maintenance | Periodic health audit of Git-tracked ADRs, `adr/INDEX.md`, `CONTEXT`, and legacy docs |
| 🗣️ **[grimoire-refine](./skills/grimoire-refine/SKILL.md)** | `🤖 Auto` | Design | Coordinate clarification, candidate knowledge handoff, living specs, local tickets, and loop handoff |
| 🧭 **[grimoire-assess](./skills/grimoire-assess/SKILL.md)** | `🤖 Auto` | Design | Read-only pre-change impact assessment, blast-radius trace, rollback risk, and go/no-go verdict |
| 🔍 **[grimoire-clarify](./skills/grimoire-clarify/SKILL.md)** | `🤖 Auto` | Design | Resolve only material blocking ambiguity |
| 🧠 **[grimoire-record](./skills/grimoire-record/SKILL.md)** | `🤖 Auto` | Design | Maintain project glossary, non-obvious constraints, anchored ADRs, and `adr/INDEX.md` |
| 📝 **[grimoire-spec](./skills/grimoire-spec/SKILL.md)** | `🤖 Auto` | Design | Maintain living capability specs and observable acceptance criteria |
| ✂️ **[grimoire-slice](./skills/grimoire-slice/SKILL.md)** | `🤖 Auto` | Design | Decompose requirements into local ephemeral value or enabling tickets |
| 🗺️ **[grimoire-plan](./skills/grimoire-plan/SKILL.md)** | `🤖 Auto` | Delivery | Create revisable implementation plans when needed, standalone or within loop |
| 🔄 **[grimoire-loop](./skills/grimoire-loop/SKILL.md)** | `🤖 Auto` | Delivery | Coordinate implementation, risk-scaled QA, and post-change knowledge drift checks |
| 🚑 **[grimoire-hotfix](./skills/grimoire-hotfix/SKILL.md)** | `🤖 Auto` | Delivery | Coordinate urgent bug fixes with minimal blast radius, regression tests, and symptom verification |
| ⚡ **[grimoire-optimize](./skills/grimoire-optimize/SKILL.md)** | `🤖 Auto` | Delivery | Improve latency, memory, throughput, or startup via baselines, profiling, and keep-or-revert iterations |
| 🚢 **[grimoire-ship](./skills/grimoire-ship/SKILL.md)** | `🤖 Auto` | Delivery | Prepare existing changes for commit or PR with diff-scoped cleanup, QA, and evidence summary |
| 🐛 **[grimoire-debug](./skills/grimoire-debug/SKILL.md)** | `🤖 Auto` | Delivery | Reproduce and diagnose failures with adaptive depth and causal evidence |
| ⚙️ **[grimoire-implement](./skills/grimoire-implement/SKILL.md)** | `🤖 Auto` | Delivery | Implement code from a clear plan, ticket, spec, or conversation |
| 🧪 **[grimoire-test](./skills/grimoire-test/SKILL.md)** | `🤖 Auto` | QA | Write proportionate tests using appropriate structures and boundaries |
| 📋 **[grimoire-review](./skills/grimoire-review/SKILL.md)** | `🤖 Auto` | QA | Review diffs and code for defects and risks with evidence-backed severity |
| ✅ **[grimoire-check](./skills/grimoire-check/SKILL.md)** | `🤖 Auto` | QA | Audit behavior against original user intent, criteria, and artifacts |
| 🧩 **[grimoire-refactor](./skills/grimoire-refactor/SKILL.md)** | `🤖 Auto` | Refactoring | Coordinate large refactoring through dependency-ordered waves and integrated acceptance |
| 🧭 **[grimoire-map](./skills/grimoire-map/SKILL.md)** | `🤖 Auto` | Refactoring | Persist and incrementally refresh an evidence-backed codebase map |
| 🏗️ **[grimoire-improve](./skills/grimoire-improve/SKILL.md)** | `🤖 Auto` | Refactoring | Audit architecture and implement authorized responsibility/dependency improvements |
| 🧹 **[grimoire-simplify](./skills/grimoire-simplify/SKILL.md)** | `🤖 Auto` | Refactoring | Simplify behavior-preserving code from one function to a full repository |

### 📄 Paper

| Skill | Mode | Description |
| --- | :---: | --- |
| 🔬 **[paper-research](./skills/paper-research/SKILL.md)** | `🤖 Auto` | Frame research questions, design methods, and plan discriminating experiments |
| ✍️ **[paper-write](./skills/paper-write/SKILL.md)** | `🤖 Auto` | Structure, draft, tighten, and verify English academic manuscripts and LaTeX/BibTeX |
| 📊 **[paper-figure](./skills/paper-figure/SKILL.md)** | `🤖 Auto` | Design, style, and audit conference-grade figures, TikZ diagrams, tables, and algorithms |
| 🧑‍⚖️ **[paper-review](./skills/paper-review/SKILL.md)** | `🤖 Auto` | Critique papers like a conference PC reviewer and drive revisions and rebuttals |

### 🧰 Common

| Skill | Mode | Description |
| --- | :---: | --- |
| ✍️ **[commit](./skills/commit/SKILL.md)** | `👤 User` | Draft and execute an approved gitmoji-prefixed Conventional Commit |
| 🔎 **[retro](./skills/retro/SKILL.md)** | `👤 User` | Investigate agent mistakes and retrospect on current or historical sessions |
| 🔨 **[skill-forge](./skills/skill-forge/SKILL.md)** | `👤 User` | Create, review, and prune agent skills to maximize instruction signal density |

---

## 🛠️ Development & Testing

```bash
# Run all static skill, registry, reference, and contract tests
pnpm test
```

- **Registry sync**: [`skills.sh.json`](./skills.sh.json) and [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json) are verified against `skills/` and both READMEs on every test run.
- **Acceptance & Evals**: Static checks do not prove end-to-end agent compliance; see [`tests/loop-acceptance.md`](./tests/loop-acceptance.md), [`tests/refactoring-contract-acceptance.md`](./tests/refactoring-contract-acceptance.md), and [`tests/retro-acceptance.md`](./tests/retro-acceptance.md) for scenario evaluations.
- **Versioning**: Managed with [Changesets](./.changeset/README.md).

---

## 📜 License

Apache-2.0 © 2025 — See [LICENSE](./LICENSE) for full terms.

<div align="center">

🌟 **[Star this repo](https://github.com/wangjq4214/skills)** if you find these skills useful!

</div>
