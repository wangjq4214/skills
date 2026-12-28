---
name: grimoire-onboard
description: Use when explicitly invoked to onboard to an unfamiliar repository, legacy subsystem, or inherited module—mapping entry points, data/state flow, verification commands, architectural hazards, and optional .grimoire baseline capture. Not for answering a narrow code-navigation question (use grimoire-map), evaluating a specific proposed change (use grimoire-assess), or refactoring code (use grimoire-refactor).
disable-model-invocation: true
---

Coordinate read-only repository or subsystem onboarding through `grimoire-map`, `grimoire-improve`, and optionally authorized `grimoire-init` and `grimoire-record`. Own onboarding scope, read-only code discipline, synthesis into an actionable mental model, and separate persistence gates while specialists own their methods; never nest `grimoire-loop` or `grimoire-refactor`, and never introduce a parallel evidence ledger.

## Execution contract

Hard boundaries:
- **Read-only on code & separate persistence gates:** Never edit production code, tests, or repository config, and never run side-effecting commands without authorization. Invoking `grimoire-onboard` alone never authorizes initializing `.grimoire/`, persisting `.grimoire/map/`, or writing `CONTEXT.md` or ADRs—each requires separate explicit authorization.
- **Source-backed mental model only:** Ground entry points, flows, state owners, verification commands, and hazards in inspected source rather than directory names or stale docs. Explicitly flag README/doc-vs-source drift, dynamic/config blind spots, unread or blocked paths, and whether verification commands were inspected in config vs. actually executed.
- **No speculative or code-derivable knowledge writes:** When `.grimoire/` capture is authorized, record only confirmed durable terminology, non-obvious domain or external constraints, and established baseline decisions; never dump code-derivable module inventories into `CONTEXT.md` or record unconfirmed guesses as settled ADRs.
- **Specialist loading & exclusions:** Resolve and load each selected specialist by exact name before executing its stage; disclose unavailable skills and never claim an unavailable skill ran. Pass read-only, persistence, and exclusion limits to every specialist, and never restore disabled stages via specialist defaults.

## Workflow

1. **Scope & existing context:** Confirm onboarding scope (repository, subsystem, or module) and persistence permissions. Read existing `.grimoire/` (`CONTEXT.md`, `adr/INDEX.md`, `spec/`) and top-level READMEs or manifests as hypotheses to verify against source.
2. **Map flows & commands (`grimoire-map`):** Run a scoped read-only map (inline by default; persist `.grimoire/map/` only when explicitly authorized) covering entry points, core request/data flows, state and external-system owners, implicit config/DI/plugin registrations, and candidate build/test/lint commands. Report coverage counts, unread/blocked regions, and doc-vs-source drift.
3. **Scan architectural hazards (`grimoire-improve`):** In analyze-only mode within scope (using Git change hotspots when available as maintenance-friction clues, not defect proof), identify top coupling hotspots, concentrated responsibilities, cyclic or leaky boundaries, and fragile poorly tested seams.
4. **Optional baseline capture (`grimoire-init`, `grimoire-record`):** Only when explicitly authorized to persist a baseline: invoke `grimoire-init` if `.grimoire/` is absent (honoring its approval gate), then invoke `grimoire-record` for confirmed durable glossary, constraints, and baseline decisions. Otherwise return 1–3 concise candidate items inline without modifying `.grimoire/`.

## Completion

Deliver a concise onboarding brief: entry points and core flows, state and external owners, verified vs. config-only commands, top hazards and minefields, doc/knowledge drift, coverage limits, and optional baseline candidates or persisted paths. End with one status:
- **complete:** requested scope mapped and analyzed with source-backed findings and explicit coverage/verification limits.
- **partial:** bounded orientation delivered while named subsystems, dynamic seams, or baseline captures remain unread or unpersisted.
- **blocked / waiting for user:** source inaccessible or paused before an explicit init/recording approval gate.
