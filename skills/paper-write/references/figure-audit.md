# Figure and Table Alignment Audit

Read this reference when designing, updating, or reviewing figures, tables, or algorithm blocks alongside manuscript prose.

## Before coding a new or redesigned figure

Confirm four items first:
1. **One-sentence visual claim**: what the reader must see at a glance.
2. **Column width**: default to single-column unless a wide comparison genuinely needs two columns.
3. **Visual idiom**: mechanism schematic, architecture block diagram, timeline, or data chart.
4. **Placeholder check**: verify whether an existing placeholder still matches the current thesis.

## Visual restraint (systems conference baseline)

- Prefer shared workspace templates ([styles/osdi.mplstyle](../../../../styles/osdi.mplstyle) for Matplotlib, [styles/tikz-paper.tex](../../../../styles/tikz-paper.tex) for TikZ) over ad-hoc styling.
- Keep diagrams clean and restrained: no exclamation marks in labels, no nested translucent rounded cards or pill badges, crisp solid black strokes/bar borders (or dashed module boundaries), and label fonts close to body text size.

## Figure–prose alignment pass (check against figure source, not just caption)

- **Panel scope**: do not attribute prose-only results to a panel that omits them; ensure prose uses and explains every shown panel or column.
- **Exact labels and units**: match in-figure text, axis ticks/labels, units, rounding precision, and time granularity (e.g., per-microbatch vs. amortized per-step).
- **Reverse-reference cleanup**: whenever removing or renaming an algorithm, baseline, metric, or component, grep both `section/` and `fig/` (including plotting scripts) so stale in-figure labels (e.g., `Alg. 1`) do not linger.
- **Causal attribution**: verify that the plotted comparison actually supports the stated cause.
- **Two-column LaTeX**: place `figure*[t]` ahead of the target subsection's page break if needed to keep it on the discussion page.

## Algorithm blocks

Walk through stages using verified compiled line numbers and explain *why* each stage is needed, rather than narrating data-structure mechanics (push/pop/tie-breakers) or trivial edge-case branches in prose.
