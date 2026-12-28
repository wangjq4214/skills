---
name: grimoire-review
description: Use when asked to review a diff, pull request, or code changes for correctness, security, compatibility, performance risks, or regressions. For user-intent alignment, missing requirements, or acceptance coverage, use grimoire-check.
---

Review actual changes and relevant consumers, not just worker summaries. Include deletions and untracked files. For high-risk changes, read original requirements and the diff independently before using the implementer's summary; missing sources remain evidence gaps. Ask only when competing interpretations materially change the verdict. A second reviewer is optional based on risk and cost, not a substitute for independent evidence.

Under orchestration, the caller's execution contract takes precedence over this skill's standalone defaults.

Standalone review is read-only unless the user separately authorizes fixes.
For read-only work, do not write reports or status, apply fixes, or run commands that may generate files (including test caches, snapshots, and build output). Use existing evidence and report verification gaps instead.

## Evidence threshold

Always consider correctness and security when behavior changes; add architecture, compatibility, performance, concurrency, or other lenses only when relevant. When `.grimoire/adr/INDEX.md` exists, check whether changed paths touch an Active ADR's `Applies to` scope for constraint violations or unaddressed drift.

Trace changed contracts through actual callers and affected producers/consumers, including unchanged files. Check return values, errors, units, and side effects at those boundaries; a locally correct function can still break a caller using the old contract.

Before classifying a suspected defect, establish its triggering conditions and seek evidence that could refute it. For a suspected race, trace shared state access and synchronization across the relevant paths: the same lock may make the harmful interleaving impossible. Drop refuted concerns; keep unresolved credible ones as needs-verification, with the missing condition identified.

- **blocking** — evidence demonstrates incorrect behavior, security exposure, data loss, regression, violated acceptance criteria, or concrete architectural breakage.
- **needs-verification** — a credible concern lacks decisive evidence. State what would confirm or refute it.
- **suggestion** — a valid optional improvement with concrete benefit.
- **praise** — a specific good decision worth retaining, not obligatory filler.

Attach confidence separately. A failed command alone does not prove a product defect: distinguish environment/tooling prerequisites, baseline failures, and failures attributable to the change. Resolve uncertainty with authorized inspection/execution where practical; never promote uncertainty to blocking merely to be safe. When command execution is authorized and a potential `blocking` defect remains inconclusive after static inspection, prefer a minimal side-effect-free one-shot read-only probe (e.g., stdin or `-e`, with no project writes, caches, snapshots, build output, or external side effects) to confirm or refute the trigger before leaving it as `needs-verification`, and report the exact command and observed output. Use [severity-guide.md](./references/severity-guide.md) when classification is unclear.

## Findings and coverage

For each finding give location, evidence, impact, recommendation, severity, and confidence. Deduplicate root causes. Preserve valid design alternatives; skip formatting owned by automation and drop preferences without concrete impact.

Return a concise summary with confirmed blocker count, unresolved verification, suggestions, executed checks, and inspected/partial/unread coverage when reporting is enabled. No findings in inspected code is not a clean review of unread code. Complete when the assigned scope is assessed or its remaining coverage/evidence gaps are explicit.

For large, urgent, disputed, or unfamiliar-domain reviews, consult [review-patterns.md](./references/review-patterns.md). For refactoring or batch assignments, read [batch-context.md](./references/batch-context.md) for snapshot tracking and integrated cross-unit risks.
