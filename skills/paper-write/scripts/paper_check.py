#!/usr/bin/env python3
"""Deterministic lint and layout checks for LaTeX/Typst papers in this workspace.

Subcommands:
  layout <pdf>        Check orphan/widow lines, page-N+1 spillover, and blank whitespace.
  prose  <tex_or_dir> Check sentence-length rhythm, AI words, semicolons, and 2nd-order templates.
  refs   <paper_dir>  Check TBD counts, simulator wording, fig/ stale labels, and .bib hygiene.
"""

from __future__ import annotations

import argparse
import math
import re
import shutil
import statistics
import subprocess
import sys
from pathlib import Path

BANNED_WORDS = [
    "utilize", "utilizes", "utilized", "utilizing",
    "leverage", "leverages", "leveraged", "leveraging",
    "facilitate", "facilitates", "facilitated", "facilitating",
    "empower", "empowers", "empowered", "empowering",
    "ameliorate", "alleviate", "mitigate", "mitigates", "mitigated", "mitigating",
    "exacerbate", "exacerbates", "exacerbated", "exacerbating",
    "elucidate", "delineate", "necessitate", "necessitates", "necessitated",
    "paradigm", "multifaceted", "overarching", "holistic", "delve", "seamless",
]
BANNED_RE = re.compile(r"\b(" + "|".join(BANNED_WORDS) + r")\b", re.IGNORECASE)
TAIL_MARKER_RE = re.compile(
    r"^(Therefore|Thus|Hence|As a result|Consequently|Moreover),", re.IGNORECASE
)
ANTITHESIS_RE = re.compile(r"\b(rather than|not\s+[^.,;]{2,40},\s*but)\b", re.IGNORECASE)
SIMULATOR_RE = re.compile(r"\b(simulat(?:or|ion|ed|ing)|emulat(?:or|ion|ed))\b", re.IGNORECASE)


def _strip_tex_comments(text: str) -> str:
    return re.sub(r"(?<!\\)%.*", "", text)


def _clean_tex_for_prose(text: str) -> str:
    text = _strip_tex_comments(text)
    # Remove non-prose environments
    for env in ("equation", "align", "gather", "figure", "figure*", "table", "table*", "algorithm", "lstlisting", "tikzpicture"):
        text = re.sub(rf"\\begin\{{{re.escape(env)}\*?\}}.*?\\end\{{{re.escape(env)}\*?\}}", " ", text, flags=re.S)
    text = re.sub(r"\$\$.*?\$\$", " MATH ", text, flags=re.S)
    text = re.sub(r"\$[^$\n]+\$", " MATH ", text)
    text = re.sub(r"\\(?:cite|ref|eqref|secref|figref|tabref|label)\{[^}]*\}", "", text)
    text = re.sub(r"\\(?:emph|textbf|textit|texttt|tbd|op|sysname|sys)\{([^}]*)\}", r"\1", text)
    text = re.sub(r"\\[a-zA-Z]+\*?(?:\[[^\]]*\])?", " ", text)
    text = re.sub(r"[{}~]", " ", text)
    return text


def _split_sentences(clean_text: str) -> list[str]:
    # Protect common abbreviations
    protected = re.sub(r"\b(Fig|Tab|Sec|Eq|Alg|Ref|vs|e\.g|i\.e|et al)\.", r"\1<DOT>", clean_text)
    raw = re.split(r"(?<=[.!?])\s+", protected)
    out = []
    for s in raw:
        s = s.replace("<DOT>", ".").strip()
        words = re.findall(r"[A-Za-z0-9][A-Za-z0-9'-]*", s)
        if len(words) >= 4:
            out.append(s)
    return out


def cmd_prose(args: argparse.Namespace) -> int:
    target = Path(args.path)
    files = [target] if target.is_file() else sorted(target.rglob("*.tex"))
    files = [f for f in files if "fig" not in f.parts and "tmp" not in f.parts]
    if not files:
        print(f"No .tex files found under {target}", file=sys.stderr)
        return 1

    print("=== Prose Rhythm & Style Check ===")
    print(f"{'File':36s} {'Sent':>4s} {'Mean':>5s} {'Std':>5s} {'<=12':>5s} {'13-25':>6s} {'>=26':>5s} {'MaxRun':>6s}")
    total_issues = 0

    for f in files:
        raw = f.read_text(encoding="utf-8", errors="replace")
        no_comment = _strip_tex_comments(raw)
        clean = _clean_tex_for_prose(raw)
        sents = _split_sentences(clean)
        if not sents:
            continue
        lens = [len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'-]*", s)) for s in sents]
        mean = statistics.mean(lens)
        std = statistics.pstdev(lens) if len(lens) > 1 else 0.0
        short_pct = 100.0 * sum(1 for x in lens if x <= 12) / len(lens)
        mid_pct = 100.0 * sum(1 for x in lens if 13 <= x <= 25) / len(lens)
        long_pct = 100.0 * sum(1 for x in lens if x >= 26) / len(lens)
        max_run, cur_run = 0, 0
        for x in lens:
            if 13 <= x <= 25:
                cur_run += 1
                max_run = max(max_run, cur_run)
            else:
                cur_run = 0
        rel = str(f.relative_to(target.parent if target.is_file() else target))
        print(f"{rel:36s} {len(lens):4d} {mean:5.1f} {std:5.1f} {short_pct:4.0f}% {mid_pct:5.0f}% {long_pct:4.0f}% {max_run:6d}")

        # Line-level checks
        lines = raw.splitlines()
        banned_hits = []
        semi_hits = []
        anti_hits = []
        bullet_hits = []
        for idx, line in enumerate(lines, 1):
            code = _strip_tex_comments(line)
            for m in BANNED_RE.finditer(code):
                banned_hits.append((idx, m.group(0)))
            if ";" in code and not re.search(r"\\(cite|url|href|foreach)", code):
                semi_hits.append(idx)
            for m in ANTITHESIS_RE.finditer(code):
                anti_hits.append((idx, m.group(0)))
            if re.search(r"\\begin\{(itemize|enumerate)\}", code):
                bullet_hits.append(idx)

        # Consecutive paragraph-ending discourse markers
        paras = [p.strip() for p in re.split(r"\n\s*\n", no_comment) if p.strip()]
        consec_tail = 0
        tail_runs = 0
        for p in paras:
            psents = _split_sentences(_clean_tex_for_prose(p))
            if psents and TAIL_MARKER_RE.match(psents[-1]):
                consec_tail += 1
                if consec_tail >= 2:
                    tail_runs += 1
            else:
                consec_tail = 0

        if banned_hits:
            total_issues += len(banned_hits)
            sample = ", ".join(f"L{ln}:{w}" for ln, w in banned_hits[:8])
            print(f"  [AI-WORD] {rel}: {len(banned_hits)} hits ({sample})")
        if semi_hits:
            total_issues += len(semi_hits)
            print(f"  [SEMICOLON] {rel}: {len(semi_hits)} lines ({', '.join(f'L{x}' for x in semi_hits[:8])})")
        if tail_runs:
            total_issues += tail_runs
            print(f"  [TAIL-MARKER] {rel}: {tail_runs} consecutive paragraph-ending Therefore/Thus/As-a-result run(s)")
        if len(anti_hits) >= 4:
            print(f"  [ANTITHESIS] {rel}: {len(anti_hits)} 'rather than / not X, but Y' occurrences")
        if max_run >= 6:
            print(f"  [FLAT-RHYTHM] {rel}: {max_run} consecutive 13-25w sentences (consider length variation)")
        if bullet_hits:
            print(f"  [BULLET-LIST] {rel}: {len(bullet_hits)} list(s) ({', '.join(f'L{x}' for x in bullet_hits[:8])}); prefer continuous prose outside Contributions")

    print(f"\nProse check complete. Flagged items: {total_issues}")
    return 0


def cmd_refs(args: argparse.Namespace) -> int:
    root = Path(args.paper_dir)
    if not root.exists():
        print(f"Path not found: {root}", file=sys.stderr)
        return 1

    print(f"=== Cross-Artifact & Bib Check: {root} ===")
    tex_files = sorted(root.rglob("*.tex"))
    fig_files = [f for f in tex_files if "fig" in f.parts]
    body_files = [f for f in tex_files if "fig" not in f.parts]

    tbd_count = 0
    sim_hits = []
    forbid_patterns = [re.compile(p) for p in (args.forbid or [])]
    forbid_hits = []
    fig_labels: list[tuple[str, str, int]] = []
    referenced_labels: set[str] = set()

    for f in tex_files:
        rel = str(f.relative_to(root))
        for idx, line in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            code = _strip_tex_comments(line)
            tbd_count += len(re.findall(r"\\tbd\{|\bTODO\b|\bFIXME\b", code))
            if SIMULATOR_RE.search(code):
                sim_hits.append((rel, idx, code.strip()[:90]))
            for pat in forbid_patterns:
                if pat.search(code):
                    forbid_hits.append((rel, idx, pat.pattern, code.strip()[:90]))
            if "fig" not in f.parts:
                for m in re.finditer(r"\\label\{(fig:[^}]+)\}", code):
                    fig_labels.append((m.group(1).strip(), rel, idx))
            for m in re.finditer(r"\\(?:ref|cref|Cref|autoref|figref|Figref|fref|vref)\{([^}]+)\}", code):
                for lbl in m.group(1).split(","):
                    lbl = lbl.strip()
                    if lbl:
                        referenced_labels.add(lbl)

    # Figure-specific checks: exclamation marks in TikZ/figure labels
    fig_bangs = []
    for f in fig_files:
        rel = str(f.relative_to(root))
        for idx, line in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            code = _strip_tex_comments(line)
            # Ignore TikZ color mixing (blue!20!white) and LaTeX negative thin space (\!)
            cleaned = re.sub(r"[A-Za-z]+!\d+(?:![A-Za-z0-9]+)*|\\!", "", code)
            if "!" in cleaned and not re.search(r"\\resizebox|!=", cleaned):
                fig_bangs.append((rel, idx, code.strip()[:90]))

    print(f"TBD/TODO markers: {tbd_count}")
    if sim_hits:
        print(f"Simulator/emulation wording ({len(sim_hits)} hits):")
        for rel, idx, snippet in sim_hits[:10]:
            print(f"  {rel}:L{idx}: {snippet}")
    if fig_bangs:
        print(f"Possible exclamation marks in figure sources ({len(fig_bangs)} hits):")
        for rel, idx, snippet in fig_bangs[:10]:
            print(f"  {rel}:L{idx}: {snippet}")
    if forbid_hits:
        print(f"Forbidden/stale label hits ({len(forbid_hits)} hits):")
        for rel, idx, pat, snippet in forbid_hits[:15]:
            print(f"  [{pat}] {rel}:L{idx}: {snippet}")
    unref_figs = [(rel, idx, lbl) for lbl, rel, idx in fig_labels if lbl not in referenced_labels]
    if unref_figs:
        print(f"Unreferenced figure labels ({len(unref_figs)}):")
        for rel, idx, lbl in unref_figs[:15]:
            print(f"  {rel}:L{idx}: {lbl}")

    # BibTeX hygiene
    bib_files = sorted(root.rglob("*.bib"))
    for bf in bib_files:
        rel = str(bf.relative_to(root))
        text = bf.read_text(encoding="utf-8", errors="replace")
        brace_hits = []
        and_others = []
        proc_long = 0
        proc_short = 0
        for idx, line in enumerate(text.splitlines(), 1):
            if re.search(r"^\s*title\s*=\s*\{\{[^}]+\}\}\s*,?\s*$", line, re.I):
                brace_hits.append((idx, line.strip()[:90]))
            elif re.search(r"^\s*title\s*=\s*\{.*\{[A-Z][a-z]+-[A-Z][a-z]+\}", line):
                brace_hits.append((idx, line.strip()[:90]))
            if re.search(r"\band\s+others\b", line, re.I):
                and_others.append(idx)
            if re.search(r"^\s*booktitle\s*=", line, re.I):
                if "Proceedings of" in line or "Proc." in line:
                    proc_long += 1
                else:
                    proc_short += 1
        print(f"\nBibTeX ({rel}): long-venue={proc_long}, short-venue={proc_short}, 'and others'={len(and_others)}, inner-brace-titles={len(brace_hits)}")
        if proc_long > 0 and proc_short > 0:
            print("  [WARN] Mixed booktitle styles (both 'Proceedings of...' and short venue names).")
        for idx, snippet in brace_hits[:8]:
            print(f"  [BIB-BRACE] {rel}:L{idx}: {snippet}")
        if and_others:
            print(f"  [BIB-AUTHORS] 'and others' at lines: {', '.join(f'L{x}' for x in and_others[:10])}")

    return 0


def cmd_layout(args: argparse.Namespace) -> int:
    pdf = Path(args.pdf)
    if not pdf.exists():
        print(f"PDF not found: {pdf}", file=sys.stderr)
        return 1

    print(f"=== PDF Layout Check: {pdf} ===")

    # 1. Orphan/widow and page-N+1 spillover via pdftotext -raw
    pdftotext = shutil.which("pdftotext")
    if pdftotext:
        res = subprocess.run([pdftotext, "-raw", str(pdf), "-"], capture_output=True, text=True, encoding="utf-8", errors="replace")
        pages = res.stdout.split("\x0c")
        if pages and not pages[-1].strip():
            pages = pages[:-1]
        print(f"Pages (pdftotext -raw): {len(pages)}")

        if args.max_body_pages and len(pages) > args.max_body_pages:
            p_next = pages[args.max_body_pages].splitlines()
            non_empty = [l.strip() for l in p_next if l.strip()][:8]
            print(f"\nFirst lines of page {args.max_body_pages + 1} (body budget = {args.max_body_pages}):")
            for l in non_empty:
                print(f"  | {l}")

        if args.orphans:
            orphans = []
            for pno, ptxt in enumerate(pages, 1):
                if args.max_body_pages and pno > args.max_body_pages:
                    break
                lines = [l.strip() for l in ptxt.splitlines()]
                for i in range(1, len(lines)):
                    cur = lines[i]
                    prev = lines[i - 1]
                    if not cur or not prev:
                        continue
                    # Heuristic: paragraph tail line has 1-2 words (excluding numeric citations), ends sentence, preceded by a long line
                    cur_no_cite = re.sub(r"\s*\[[\d,\s–-]+\]", "", cur).strip()
                    words = cur_no_cite.split()
                    if cur_no_cite and 1 <= len(words) <= 2 and len(cur) <= 26 and cur[-1] in ".?!)" and len(prev) >= 35:
                        # Skip pure numbers / section headers / figure captions
                        if not re.match(r"^(\d+[\.\)]?|Fig\.|Figure|Table|Algorithm|\[\d+\])", cur):
                            orphans.append((pno, cur, prev[-45:]))
            print(f"\nCandidate orphan tail lines (1-2 words, body): {len(orphans)}")
            for pno, cur, prev_tail in orphans[:25]:
                print(f"  p.{pno:2d}: ...{prev_tail}  ==>  [{cur}]")
    else:
        print("Note: pdftotext not found in PATH; skipping -raw orphan check.")

    # 2. Blank / sparse page audit via PyMuPDF (fitz)
    try:
        import pymupdf as fitz  # type: ignore
    except ImportError:
        print("Note: pymupdf (fitz) not installed; run `uv sync --dev` to enable blank-page coverage checks.")
        return 0

    doc = fitz.open(str(pdf))
    sparse_pages = []
    for i, page in enumerate(doc, 1):
        h = page.rect.height
        blocks = page.get_text("blocks")
        imgs = page.get_images()
        drawings = page.get_drawings()
        if not blocks and not imgs and not drawings:
            sparse_pages.append((i, 1.0, "completely blank"))
            continue
        # Estimate vertical ink span excluding top/bottom 8% header/footer margin
        y_top_limit = h * 0.08
        y_bot_limit = h * 0.92
        body_y1 = y_top_limit
        for b in blocks:
            if b[3] > y_top_limit and b[1] < y_bot_limit:
                body_y1 = max(body_y1, min(b[3], y_bot_limit))
        for d in drawings:
            r = d.get("rect")
            if r and r.y1 > y_top_limit and r.y0 < y_bot_limit:
                body_y1 = max(body_y1, min(r.y1, y_bot_limit))
        used_ratio = max(0.0, (body_y1 - y_top_limit) / (y_bot_limit - y_top_limit))
        blank_ratio = 1.0 - used_ratio
        if blank_ratio >= args.blank_threshold:
            sparse_pages.append((i, blank_ratio, f"bottom ~{blank_ratio*100:.0f}% blank"))

    print(f"\nSparse/blank pages (>= {args.blank_threshold*100:.0f}% bottom blank): {len(sparse_pages)}")
    for pno, ratio, note in sparse_pages[:25]:
        print(f"  p.{pno:3d}: {note}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Deterministic lint & layout checker for academic papers.")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_layout = sub.add_parser("layout", help="Check PDF orphans, page budget, and blank pages.")
    p_layout.add_argument("pdf", help="Path to compiled PDF.")
    p_layout.add_argument("--max-body-pages", type=int, default=0, help="Body page limit (excluding references).")
    p_layout.add_argument("--orphans", action="store_true", default=True, help="Check 1-2 word orphan lines.")
    p_layout.add_argument("--no-orphans", action="store_false", dest="orphans")
    p_layout.add_argument("--blank-threshold", type=float, default=0.45, help="Flag pages with >= this bottom blank ratio (default 0.45).")
    p_layout.set_defaults(func=cmd_layout)

    p_prose = sub.add_parser("prose", help="Check sentence-length rhythm and AI/style patterns in .tex files.")
    p_prose.add_argument("path", help="Path to a .tex file or paper section directory.")
    p_prose.set_defaults(func=cmd_prose)

    p_refs = sub.add_parser("refs", help="Check TBD counts, simulator wording, fig/ labels, and .bib hygiene.")
    p_refs.add_argument("paper_dir", help="Root directory of a LaTeX paper.")
    p_refs.add_argument("--forbid", action="append", default=[], help="Regex to flag across section/ and fig/ (repeatable).")
    p_refs.set_defaults(func=cmd_refs)

    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
