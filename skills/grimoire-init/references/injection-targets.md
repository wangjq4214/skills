# Injection targets

## Choose targets

Inspect root `AGENTS.md` and `CLAUDE.md`. Recommend the file used by the intended agent; if several agents need registration, propose each relevant target explicitly rather than selecting by filename priority or modifying every file found. If the intended agent is unclear, ask which target(s) to use as part of plan approval.

Treat other names, including `CURSOR.md` and `AGENT.md`, as candidates only when project configuration or the user confirms they are loaded; their presence alone does not establish host support. If no suitable target exists, offer to create root `AGENTS.md`, making any unverified host support explicit. Do not claim registration is effective while that support remains unresolved.

## Registration block

```markdown
<!-- GRIMOIRE:START -->
## Grimoire

This project maintains shared knowledge at `.grimoire/`:

- `CONTEXT.md` — project glossary and non-obvious domain constraints (may split into `CONTEXT-[domain].md`)
- `adr/` — active architecture decision records (scan `adr/INDEX.md` first)
- `spec/` — living capability/domain specifications

Consult `adr/INDEX.md` and relevant grimoire files before making design decisions that affect project concepts, architecture, or requirements.

Workflow orchestrators (invoke directly or route via `grimoire-help`; do not auto-escalate on routine edits):

| Need | Workflow |
| --- | --- |
| Unsure which workflow to pick (natural-language routing) | `grimoire-help` |
| Onboarding to an unfamiliar repo or legacy subsystem | `grimoire-onboard` |
| Fuzzy requirements, spec, or tickets | `grimoire-refine` |
| High-risk change impact, blast radius, or go/no-go review | `grimoire-assess` |
| Coordinated implementation, QA gates, or checkpoints | `grimoire-loop` |
| Urgent bug fix, regression, or incident patch | `grimoire-hotfix` |
| Metric-driven performance optimization (latency, memory, throughput) | `grimoire-optimize` |
| Pre-commit/PR self-check, diff cleanup, and handoff summary | `grimoire-ship` |
| Subsystem or repo-wide structural refactor | `grimoire-refactor` |
| Periodic cleanup of stale tracked `.grimoire/` docs | `grimoire-tidy` |
| Routine bounded task or direct Q&A | Plain request (no orchestrator) |
<!-- GRIMOIRE:END -->
```

## Propose the action

- Neither marker exists: append the block, adding a trailing newline first if needed.
- One complete block exists: offer keep, replace with the canonical block, or merge; show the proposed result.
- Multiple complete, non-nested blocks exist: propose consolidation into one, preserving content between them.
- Markers are unpaired, reversed, or nested: show the malformed region and propose exact repair boundaries for explicit approval. Without that approval, leave the target unchanged and report registration as blocked.

Do not delete or reorder unrelated content outside approved block or repair boundaries.
