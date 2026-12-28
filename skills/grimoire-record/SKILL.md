---
name: grimoire-record
description: Use when asked to record or update project terminology, domain constraints, or architectural decisions (ADRs), or to assess a proposed knowledge-recording batch. Not for ordinary task requirements, code-derivable module structure, or progress logs.
---

## Persistence authorization

A user request to record or update knowledge authorizes writes for that requested scope, subject to write restrictions; do not ask for redundant confirmation. A settled fact, a correction in conversation, or a candidate batch from `grimoire-refine`, `grimoire-loop`, or `grimoire-refactor` is not write authorization. A coordinator must pass through the user's recording authorization and scope, not infer it from invoking a workflow or selecting spec/ticket output.

Without that authorization, return qualifying candidates as unpersisted, pending approval. Do not create or modify knowledge-store files. Apply the recording procedures below only to authorized updates.

## What to record

Write only `.grimoire/CONTEXT.md`, its indexed `CONTEXT-[domain].md` files, `adr/NNNN-title.md`, and `adr/INDEX.md`. Do not bootstrap the store, interview the user, or write specs/tickets.

Record project-specific terminology, synonyms, business boundaries, non-obvious domain/external constraints, and durable cross-module architectural decisions whose rationale helps future work. Skip code-derivable module relationships (owned by source code and `grimoire-map`), transient details, speculation, unconfirmed assumptions, routine defaults, and ordinary task requirements.

Read existing relevant entries before writing. Resolve factual conflicts from evidence; return material unresolved conflicts to the user or coordinator instead of inventing knowledge.

Before qualifying writes, verify a knowledge store exists: an artifact-only `.grimoire/` is not initialization. If absent, report that `grimoire-init` is needed to establish CONTEXT/ADR; do not bootstrap it through recording. Create missing target files/directories only within authorized maintenance of an existing store. When writes are restricted, report qualifying pending items, not a persistence claim.

Under a coordinator (`grimoire-refine`, `grimoire-loop`, or `grimoire-refactor`), process the supplied authorized qualifying batch and return the completion report below. Reuse relevant reads unless sources changed or conflicts require rechecking. Do not independently settle decisions or launch clarification.

## Glossary and domain constraints

Read `CONTEXT.md` and relevant indexed files. Match by name and synonym; reuse matching entries and update changed definitions or constraints rather than append duplicates.

Use the glossary shape (`### Term`, `Definition`, optional `Synonyms`, optional `Constraints`); read [context-template.md](./references/context-template.md) when splitting domains or updating `## Domain Index`. Split files only when domain grouping or navigation benefits; move rather than duplicate entries, index every domain file in `CONTEXT.md`, and update index counts after edits or moves. Corrections, merges, deprecation, and removal are allowed; summarize destructive changes.

## Architectural decisions

Apply a high ADR bar: record only cross-module commitments, high switching-cost choices, external/policy constraints, or meaningful rejected alternatives that code and Git history alone would not preserve. Leave local single-file or single-module choices to commit messages or brief `Why` comments. When a constraint can be enforced by tests, types, or linters, prefer encoding it there and link that enforcement in the ADR.

Default to recording ADRs once the decision has landed in code (`Active`) or when explicitly requested. Read `adr/INDEX.md` (if present) and relevant ADRs to avoid duplication. New records use the next unused `NNNN-title-with-dashes.md` in `adr/`. Read [adr-template.md](./references/adr-template.md) when creating a record, updating `adr/INDEX.md`, or changing status; every ADR requires `**Applies to:**`, `**Enforced by:**`, and `**Revisit when:**`. Record known rationale and alternatives only; do not invent them to fill the template.

Preserve decision history and keep `adr/INDEX.md` synced to `Active` ADRs only:
- A changed decision needs a new superseding ADR with bidirectional links; mark the old record `Superseded` and remove it from `adr/INDEX.md`.
- Correct factual errors or unclear wording in place only when the decision is unchanged; add a dated correction note.
- Merge duplicates under one canonical record, mark others `Superseded` with links, and update `adr/INDEX.md`.
- Delete only records created in error with no historical value; summarize deletion when future readers need it.

## Completion

Read back entries or inspect diffs. Qualifying knowledge is recorded or has a concrete skip/block reason; `CONTEXT.md` entries and domain indexes remain consistent, ADR anchors (`Applies to`, `Enforced by`, `Revisit when`), history links, and `adr/INDEX.md` are valid, and only authorized knowledge-store paths changed.

Return changed paths and verification results, concrete skip reasons, and any pending items with blockers.