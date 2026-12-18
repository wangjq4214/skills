---
name: paper-figure
description: Use when designing, coding, styling, or auditing academic paper figures, charts, TikZ diagrams, tables, or algorithm blocks—including Matplotlib/TikZ conference styling, single- vs. two-column layout, figure-prose numeric/unit alignment, and removing stale in-figure labels. For manuscript prose or LaTeX compilation use paper-write; for experiment design use paper-research.
---

# Paper Figures, Tables, and Algorithms

Produce clean, print-safe systems-conference visuals that directly support the paper's main claim and match the surrounding prose.

## 1. Confirm visual intent before coding

Before creating or redesigning a figure, confirm four items:
1. **One-sentence visual claim**: what the reader must see at a glance.
2. **Column width**: default to single-column unless a wide comparison genuinely needs two columns.
3. **Visual idiom**: mechanism schematic, architecture block diagram, timeline, or data chart (use a topology/setup diagram when target scenario, testbed, and emulation/simulation need clear visual separation).
4. **Placeholder handling**: check whether an existing placeholder still matches the current thesis; keep placeholder figures/tables inline in the manuscript source rather than creating throwaway external placeholder files.

## 2. Visual restraint (systems conference baseline)

- **Reuse bundled templates** instead of ad-hoc styling:
  - Matplotlib charts: [assets/osdi.mplstyle](assets/osdi.mplstyle) (3.33 in single-column baseline, 300 DPI, solid black edges, body-matched typography).
  - TikZ schematics: [assets/tikz-paper.tex](assets/tikz-paper.tex) (print-safe pastel fills, crisp black strokes, 1:1 single/double-column typography tiers).
  - If the target project already provides its own `styles/` or palette file, follow the project's existing palette and macros; when the project or user references an existing paper/figure style, inspect the actual reference figure before drafting.
- **Keep diagrams restrained**: no exclamation marks in labels, no nested translucent rounded cards or pill badges, crisp solid black strokes/bar borders (or dashed module boundaries), and label fonts close to body text size. Avoid text-heavy "box-of-sentences" schematics—convey mechanisms through spatial layout, arrows, and visual grouping rather than paragraphs inside boxes.

## 3. Figure–prose alignment audit

Check against the **figure source** (plotting scripts / `.tex` / `.tikz`), not just the caption:
- **Panel scope**: never attribute prose-only results to a panel that omits them; ensure prose uses and explains every shown panel or column.
- **Exact labels and units**: match in-figure text, axis ticks/labels, units, rounding precision, and time granularity (e.g., per-microbatch vs. amortized per-step). Never guess experimental parameters or values—inspect the experiment script or data source.
- **Reverse-reference cleanup**: whenever removing or renaming an algorithm, baseline, metric, or component, grep both `section/` and `fig/` (including plotting scripts) so stale in-figure labels (e.g., `Alg. 1`) do not linger.
- **Causal attribution**: verify that the plotted comparison actually supports the stated cause.
- **Two-column LaTeX & rebuild**: place `figure*[t]` ahead of its target subsection's page break if needed to keep it on the discussion page. When replacing a standalone PDF figure included via `\includegraphics`, force a rebuild (`latexmk -g`) because incremental builds may miss figure-only changes.
- **Visual audit (figure + page)**: after compiling, visually inspect both the standalone rendered figure (checking overlap, crowding, and text density) and the affected full pages of the compiled paper PDF (checking page-level float clustering across adjacent pages).

## 4. Tables and algorithm blocks

- **Tables**: every table must serve an argument—delete or merge tables with low information density or no link to a core claim.
- **Algorithm blocks**: walk through stages using verified compiled line numbers and explain *why* each stage is needed, rather than narrating data-structure mechanics (push/pop/tie-breakers) or trivial edge-case branches in prose.

For manuscript prose or full LaTeX/PDF layout verification after updating figures, hand off to [paper-write](../paper-write/SKILL.md) (and [latex-verify.md](../paper-write/references/latex-verify.md)).
