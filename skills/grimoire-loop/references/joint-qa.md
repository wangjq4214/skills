# Joint review + check

Read when both `grimoire-review` and `grimoire-check` are enabled for the same change and the execution contract permits grouping.

Default to one inline pass with both skills loaded. Read the complete diff and original task/sources once; share relevant code, tests, and execution evidence for that snapshot. Reuse actual source evidence, not just the implementer's summary; inspect additional consumers or requirements as either axis demands.

Keep two assessments distinct:
- **Code Risk — `grimoire-review`:** correctness, security, compatibility, performance, and other relevant regression risks.
- **Intent Check — `grimoire-check`:** source-derived outcomes and constraints, including missing behavior and unauthorized extras even when tests pass.

When reporting is enabled, return one consolidated result: deduplicate findings by root cause, retain both axis labels where applicable, and preserve criterion-to-evidence coverage and each axis's unresolved gaps. Count a shared blocker once. Assess acceptance once against the required evidence from both axes; no code findings does not establish intent satisfaction, and matched requirements do not establish code safety.

Do not create two agents merely because two skills are selected. Use authorized parallel reviewers only when context size, risk, or the value of independent scrutiny justifies it. Share the same source snapshot and prior evidence, not predetermined verdicts; independent reviewers may reread sources. Keep separate stages when required by order or human gates, and never enable an excluded axis through this path.
