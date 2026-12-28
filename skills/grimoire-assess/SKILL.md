---
name: grimoire-assess
description: Use when explicitly invoked before editing code to evaluate a high-risk change, contract or schema update, dependency upgrade, or technical proposal—tracing blast radius, hidden couplings, compatibility and rollback risks, and a go/no-go decision. Not for clarifying product requirements (use grimoire-refine), reviewing an existing diff (use grimoire-review), or implementing changes (use grimoire-loop).
disable-model-invocation: true
---

Coordinate read-only pre-change impact and risk assessment through `grimoire-clarify`, `grimoire-map`, `grimoire-improve`, `grimoire-review`, and optionally authorized `grimoire-record`. Own assessment scoping, read-only enforcement, blast-radius synthesis, and the go/no-go recommendation while specialists own their methods; never nest `grimoire-loop` or `grimoire-refactor`, and never introduce a parallel evidence ledger.

## Execution contract

Hard boundaries:
- **Read-only on code & artifacts:** Never edit production code, tests, config, specs, tickets, plans, or persisted map files, and never run side-effecting commands that mutate the repository. The only permitted write is persisting a settled ADR via `grimoire-record` when explicitly authorized after the decision (never auto-initializing `.grimoire/`).
- **Evidence-backed blast radius only:** Distinguish observed vs. inferred edges, dynamic/config/DI blind spots, and unread or blocked paths; search hits alone are not proof of impact, and a bounded scan never establishes whole-repository safety.
- **Specialist loading & exclusions:** Resolve and load each selected specialist by exact name before executing its stage; disclose unavailable skills and never claim an unavailable skill ran. Pass strict read-only, no-persistence, and exclusion limits to every specialist, and never restore disabled stages via specialist defaults.
- **No auto-start:** Return the assessment and recommend the smallest next step (`grimoire-plan`, `grimoire-refine`, `grimoire-loop`, or `grimoire-refactor`) without starting downstream workflows or implementing the proposal.

## Workflow

1. **Bound the proposal (`grimoire-clarify`):** Capture the proposed change, target contracts/modules, non-goals, compatibility/rollback constraints, and decision criteria. Ask only blocking questions whose answers materially change feasibility or risk; otherwise state bounded assumptions.
2. **Trace blast radius (`grimoire-map`):** Run a read-only inline scan around the target boundary—direct and indirect callers/consumers, shared state or data contracts, config/DI/plugin/generated registrations, regression test gaps, and Active ADRs in `.grimoire/adr/INDEX.md` (when present). Keep coverage limits and dynamic blind spots explicit; do not persist map files.
3. **Assess structural impact (`grimoire-improve`):** In analyze-only mode across affected seams, evaluate responsibility ownership, dependency direction, coupling or cycle introduction, and whether the proposal requires an explicit boundary or contract shift.
4. **Pre-review risks & rollback (`grimoire-review`):** Apply a read-only risk lens to API/wire/schema compatibility, migration sequencing, concurrency, security, performance, and reversibility/rollback paths. Separate demonstrated risks from credible unknowns (`needs-verification`), naming the smallest check or isolated spike that would resolve each unknown.
5. **Synthesize verdict & optional ADR (`grimoire-record`):** Issue a clear recommendation (`go`, `go with guardrails`, `spike first`, or `no-go`) with concrete prerequisites and rollback notes. Invoke `grimoire-record` only when a decision is settled and the user explicitly authorizes recording; otherwise surface 1–3 concise ADR candidates without editing `.grimoire/`.

## Completion

Report proposal and assumptions, blast-radius and coverage boundaries, structural and compatibility/rollback findings, unknowns or recommended spikes, ADR candidates, and recommended next step. End with one verdict:
- **go:** impact is bounded, contracts/rollback hold, and no blocking risks remain.
- **go with guardrails:** viable when named prerequisites, sequencing, or compatibility shims hold.
- **spike first:** credible unknowns block a safe decision until an isolated check resolves them.
- **no-go:** unacceptable blast radius, structural breakage, or unmitigable risk under stated constraints.
- **blocked / waiting for user:** missing source visibility or blocking decision question unresolved.
