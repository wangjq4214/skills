---
name: grimoire-tidy
description: Use when explicitly invoked for a periodic health audit or cleanup of Git-tracked .grimoire knowledge, or to retire obsolete tracked specs and tickets. Not for source-code cleanup or deleting local untracked workspaces.
disable-model-invocation: true
---

Keep Git-tracked `.grimoire/` compact and current, not a permanent task log. Specs are requirements contracts with continuing value (prefer living capability specs updated in place); local untracked `ticket/` and `plans/` workspaces stay outside Git by default and are excluded from `grimoire-tidy`. Retire completed redundant tracked documents or stale knowledge when the gates below pass; do not delete useful specs merely because implementation is complete.

## Scope and authority

Hard boundaries:
- **Explicit & mode-bound:** Audit and planning requests are read-only; gate evaluation does not itself perform deletion. Execution requests authorize eligible cleanup without per-file reconfirmation; ask before expanding scope or uncertain destructive edits. Never initialize a store, implement features, change requirements/acceptance, or invent decisions. Do not automatically commit, stage, stash, or archive.
- **Tracked-only:** Establish the root and inventory every Git-tracked file with `git ls-files` (including working-tree edits). Stop if tracked status cannot be established. Exclude pre-existing untracked files: do not read, extract from, edit, or delete them. Authorized outputs created during this run may be read back, edited, and verified even while untracked. Never overwrite an excluded path.
- **Write scope:** Keep edits within `.grimoire/` (never follow or edit external symlinks), except authorized incoming-reference repairs in repo docs. Source code, tests, agent config, and tooling require separate authorization; retain candidates needing unauthorized repairs, and do not create tests merely to justify retirement.
- **Gate-bound retirement:** Never delete a tracked artifact unless every retirement gate below passes. Status alone neither permits nor blocks retirement, including inactive unfinished artifacts.

Read every doc proposed for change in full plus related tracked artifacts and evidence; report unread or inaccessible areas (inventory is not content review), and work in coherent groups for large stores without silently sampling.

## Knowledge health and destinations

Follow [directory structure](../grimoire-init/references/directory-structure.md) and consult [grimoire-record](../grimoire-record/SKILL.md) for context/ADR edits; preserve ADR history, consult `map/`/`refactor/` owners before proposing changes there, and preserve unfamiliar formats.

- **Bloated `CONTEXT.md`:** keep terminology and non-obvious domain/external constraints; prune noise, requirements dumps, and code-derivable relationships owned by source/`grimoire-map`.
- **Stale or unanchored ADRs & `adr/INDEX.md` drift:** preserve choices, rationale, alternatives, and anchors (`Applies to`, `Enforced by`, `Revisit when`); flag `Active` ADRs whose anchored paths vanished or drifted, and keep `adr/INDEX.md` Active-only.
- **`spec/` & legacy tracked `ticket/`:** fold eligible legacy `NNNN-*.md` and tracked `ticket/` files into living specs, docs, or contract tests (tests may preserve behavior without preserving intent; implementation alone is not proof of the required contract). Retain a spec or ticket holding unique requirements if no adequate destination exists. Do not relocate a useful contract solely to delete its source.
- **Obsolete execution detail:** discard logs, progress notes, and completed checklists once eligible.

Prefer concise additions to existing sources; propose out-of-scope or new-doc destinations and retain sources until approved and verified. Reuse navigation, stable IDs, and filenames; split by domain/capability, not length; avoid parallel summaries, compulsory indexes (except `adr/INDEX.md`), ADR renumbering, archives, and per-run reports. Surface contradictions without resolving by recency or merging distinct requirements.

## Retirement and execution

Evaluate linked specs, ADRs, and tracked tickets together. All three gates must pass before deletion:

- **Knowledge preservation:** durable knowledge, requirements, acceptance, and constraints survive in adequate accessible sources, including requirements found only in tickets (Git history is not a home for active contracts).
- **Active-work continuity:** no current work loses its only execution contract. Search tracked files for paths, stable IDs, and plain-text references; retarget meaningful references and report the tracked-only evidence boundary. Do not discard execution detail still needed by active work.
- **Tracked recoverability and authority:** the candidate is tracked and deletion is authorized. Preserve working-tree changes unless the user explicitly authorizes deleting content unrecoverable from the index or history. Retain candidates blocked by uncertainty, unresolved contradictions, or unauthorized reference repairs.

Show proposals, retained knowledge, and blockers; audit mode stops there. For authorized execution: preserve knowledge first, repair navigation and incoming references second, and delete eligible artifacts last. Read back and verify any new destination before deleting its source, and report its untracked status without staging it. Confirm sources have not changed since review before destructive edits; retain and re-evaluate concurrent changes. Preserve decision meaning, historical distinctions, and stable IDs or their reference targets.

## Completion

Account for every originally tracked file (retained/modified/moved/merged/deleted); list newly created outputs separately with their Git status. Recheck links, incoming references, gates, and validators, distinguishing pre-existing defects. On failure, repair or restore the affected group without overwriting concurrent edits; report unresolved failures and partial coverage rather than verified success.

Completion requires no introduced dangling references or unexplained information loss. Return concise counts/paths, deletion evidence, surviving destinations, blockers, review gaps, and validation results. No deletion quota: report a no-op when nothing needs changing without churning structure, timestamps, or prose; keep the report in the response unless persistence is requested.
