---
name: paper-figure
description: Use when designing, coding, styling, or auditing academic paper figures, charts, TikZ diagrams, tables, or algorithm blocks (two-column CS systems conference baseline)—including Matplotlib/TikZ styling, column width, figure-prose numeric/unit alignment, and removing stale in-figure labels. For manuscript prose, algorithm walkthroughs, or full LaTeX/BibTeX compilation and page-budget layout use paper-write; for experiment design use paper-research.
---

# Paper Figures, Tables, and Algorithms

Produce clean, print-safe paper visuals that directly support the paper's main claim and match the surrounding prose.

## 1. Confirm visual intent before coding

Establish four items (ask the user only for what is still unclear):
1. **One-sentence visual claim**: what the reader must see at a glance.
2. **Column width & layout**: default to two-column systems-conference single-column width (~3.33 in) unless a wide comparison genuinely needs two columns (~7.0 in); verify the target conference template's actual column width if non-standard.
3. **Visual idiom**: mechanism schematic, architecture block diagram, timeline, or data chart (use a topology/setup diagram when target scenario, testbed, and emulation/simulation need clear separation).
4. **Existing placeholder handling** (when replacing a placeholder): verify whether it still matches the current thesis; keep placeholder figures or tables inline in the manuscript source rather than creating throwaway external placeholder files.

## 2. Visual restraint and portable styling

- **Reuse and copy bundled templates**: [assets/osdi.mplstyle](assets/osdi.mplstyle) and [assets/tikz-paper.tex](assets/tikz-paper.tex) provide a **two-column systems-conference baseline** (3.33 in single-column width, 300 DPI, print-safe pastel fills, crisp black strokes).
  - Copy needed template files into the paper repository (e.g., `styles/`) before referencing them—never hardcode paths pointing into a local skill installation directory.
  - If the target project already provides its own `styles/` or palette file, follow the project's existing palette and macros; when the project or user references an existing paper or figure style, inspect the actual reference figure before drafting.
- **Keep diagrams restrained**: no exclamation marks in labels, no nested translucent rounded cards or pill badges, crisp solid black strokes/bar borders (or dashed module boundaries), and label fonts close to body text size. Avoid text-heavy "box-of-sentences" schematics—convey mechanisms through spatial layout, arrows, and visual grouping rather than paragraphs inside boxes.

## 3. Figure-prose alignment and visual audit

Check against the **figure source** (plotting scripts / `.tex` / `.tikz`), not just the caption:
- **Panel scope**: never attribute prose-only results to a panel that omits them; ensure prose uses and explains every shown panel or column.
- **Exact labels and units**: match in-figure text, axis ticks/labels, units, rounding precision, and time granularity (e.g., per-microbatch vs. amortized per-step). Never guess experimental parameters or values—inspect the experiment script or data source.
- **Reverse-reference cleanup**: whenever removing or renaming an algorithm, baseline, metric, or component, grep both manuscript sources and `fig/` (including `.py` and `.tikz` scripts, or run `paper-write`'s `paper_check.py refs --forbid` if installed) so stale in-figure labels do not linger.
- **Causal attribution**: verify that the plotted comparison actually supports the stated cause.
- **Rebuild standalone figure PDFs cleanly**: after editing a standalone figure source, re-export/recompile the figure PDF and trigger a clean paper rebuild so included graphics reflect the update.
- **Visual audit (figure + page)**: inspect the actual rendered figures and compiled PDF pages visually (via rendered PNGs or a visual document-reading tool)—never rely on `pdftotext` alone—to catch label overlap, crowding, and awkward float clustering. If no visual inspection tool is available, report visual and overlap checks as `unverified`.

## 4. Tables and algorithm blocks

- **Tables**: every table must serve an argument—delete or merge tables with low information density or no link to a core claim.
- **Algorithm blocks**: keep pseudocode notation, line structure, and variable names consistent with the prose; ensure every referenced stage or line number exists in the compiled block.

## Handoffs

Hand off manuscript prose, algorithm walkthrough narrative, and full LaTeX/BibTeX compilation or page-budget layout verification to `paper-write`; hand off experiment design to `paper-research`; hand off PC-style critique to `paper-review`.
