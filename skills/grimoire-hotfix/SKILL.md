---
name: grimoire-hotfix
description: Use when explicitly invoked to coordinate an urgent bug fix, production incident patch, or regression hotfix with minimal blast radius, regression coverage, and original-symptom verification. Not for diagnosis-only triage (use grimoire-debug) or routine feature delivery (use grimoire-loop).
disable-model-invocation: true
---

Coordinate urgent failure fixes through `grimoire-debug`, `grimoire-map`, `grimoire-implement`, `grimoire-test`, `grimoire-review`, `grimoire-check`, and authorized `grimoire-record`. Own sequencing, minimal-diff discipline, blast-radius gating, and resolution status while specialists own their methods; never nest `grimoire-loop` or introduce a parallel evidence ledger.

## Execution contract

Hard boundaries:
- **Evidence before edits:** Establish causal evidence via `grimoire-debug` before production writes. Only when explicitly authorized while root cause remains provisional, apply a clearly labeled, reversible containment patch, and never report provisional containment as root-cause resolution.
- **Minimal, reversible diff:** Change only what resolves or contains the failure. Forbid opportunistic refactoring, unrelated formatting, unrequested contract or schema changes, and expanding scope to adjacent bugs (report those separately). Preserve unrelated user edits and pause before irreversible actions.
- **Specialist loading & exclusions:** Resolve and load each selected specialist by exact name before executing its stage; disclose unavailable skills and never claim an unavailable skill ran. Pass write, persistence, and exclusion limits through, and never restore disabled stages via specialist defaults.
- **Original-symptom resolution gate:** Never mark resolved from compilation, unrelated green tests, or a single clean run of an intermittent or performance failure. Report `unverified` if re-verifying the original triggering scenario is unavailable or prohibited.
- **No unauthorized side effects:** Never auto-commit, push, deploy, touch live production systems, initialize `.grimoire/`, or persist map, plan, or knowledge files without explicit authorization.

## Workflow

1. **Diagnose (`grimoire-debug`):** Capture expected vs. actual behavior, triggering input/environment, baseline, and causal evidence. Stop on diagnose-only requests. If root cause stays provisional without containment authorization, set `waiting for user` with the provisional hypothesis and next discriminating check.
2. **Bounded blast-radius check (`grimoire-map`):** Run a read-only inline trace of direct and indirect callers, config or runtime registrations, test gaps, and `.grimoire/adr/INDEX.md` Active ADRs intersecting the candidate patch boundary. Do not persist map files or scan unrelated subsystems.
3. **Minimal patch & regression coverage (`grimoire-implement`, `grimoire-test`):** Apply the smallest reversible fix (noting the rollback path when non-trivial). When testing is enabled and recurrence risk warrants it, add or update focused regression coverage for the triggering condition and confirm fault detection where practical. Remove temporary diagnostic scaffolding without discarding evidence.
4. **Verify symptom & joint QA (`grimoire-review`, `grimoire-check`):** Re-run the original failing command or scenario under comparable conditions (including repetitions and distribution for intermittent or performance failures) plus affected checks. Run `grimoire-review` and `grimoire-check` over the actual diff—defaulting to one inline pass sharing source evidence while keeping code-risk and scope/intent findings distinct, explicitly checking caller breakage, rollback safety, and `extra` out-of-scope edits. After any repair write, refresh affected enabled checks.
5. **Knowledge drift check (`grimoire-record`):** Skip with zero overhead when no files changed, the run is read-only, or `.grimoire/adr/INDEX.md` and `.grimoire/spec/` do not exist or match. When changed paths touch an Active ADR or living spec—or a recurring incident pitfall warrants recording—invoke `grimoire-record` only with explicit recording authorization; otherwise list 1–3 concise ADR, constraint, or `retro` candidates without modifying `.grimoire/`.

## Completion

Briefly report root cause (or provisional status), rollback/blast-radius notes, changed files, executed checks and original-symptom verification results, QA findings, and drift/follow-up candidates. End with one status:
- **resolved:** root cause established, minimal patch and enabled checks pass, and original symptom re-verified without blockers.
- **mitigated:** authorized reversible containment applied and verified, while root cause or durable fix remains provisional.
- **unverified:** patch applied, but original-symptom verification or required QA evidence is unavailable or disabled.
- **issues remaining / blocked / waiting for user:** unresolved blockers, missing prerequisites, or paused for authorization/feedback.
