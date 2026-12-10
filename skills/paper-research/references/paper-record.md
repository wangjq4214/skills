# Paper Record Protocol (Cross-Session Consistency)

Use this to keep decisions, scope, and evidence status consistent across sessions without turning every round into bookkeeping.

## When to read and write

- **Read on start**: Open the paper's existing record (usually `research-framing.md` in the paper directory, or `research-notes/<paper-slug>/research-framing.md` if no manuscript directory exists) and any linked topic file needed for the current task. Do not load archive folders by default.
- **Write only on state change**: Update the record in place before the final reply when **decisions, scope/claims, structure, figures, terminology, or evidence status** change. Skip record writes for pure wording, tone, or layout passes.
- **Permissions**: Standing authorization covers notes only, not manuscript edits. An explicit instruction not to modify files suspends record writes.

## What to keep (one current home per fact)

Keep the record concise and current—update sections in place rather than appending full transcripts or duplicate summaries. Use one file by default; only keep separate topic files (e.g., `research/design.md`, `research/outline.md`, `research/evidence.md`, or an existing `review-*.md`) if the paper already uses them or a single file becomes cluttered.

Track only what prevents cross-session drift:
1. **Paper identity & conventions**: target venue/page budget, agreed terminology, citation/placeholder conventions.
2. **Current framing & scope**: central problem, key insight, RQs, and explicit scope boundaries.
3. **Decision status** (*accepted / proposed / rejected*): never treat an assistant suggestion or user silence as accepted; record a one-line reason when superseding an accepted choice.
4. **Evidence status** (*measured / source-supported / hypothetical / unverified*): keep accepted designs distinct from implemented code, and conditional review assumptions distinct from measurements.
5. **Open priorities**: the few unresolved choices or missing experiments needed next.

If records conflict and cannot be resolved from evidence, flag the conflict explicitly instead of silently picking the newest heading. Link the updated note in the reply.
