import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { createHash } from 'node:crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const selected = ['debug', 'map', 'refactor', 'improve', 'simplify', 'loop', 'plan', 'implement', 'test', 'review', 'check'];
const read = path => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n');
const skillPath = name => `skills/grimoire-${name}/SKILL.md`;

function markdownFiles(directory) {
  return readdirSync(join(root, directory), { withFileTypes: true }).flatMap(entry => {
    const path = `${directory}/${entry.name}`;
    return entry.isDirectory() ? markdownFiles(path) : path.endsWith('.md') ? [path] : [];
  });
}

// Static authoring checks; these do not prove an agent will execute the playbooks correctly.
test('skill names and invocation modes remain explicit', () => {
  for (const name of selected) {
    const source = read(skillPath(name));
    const metadata = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    assert.ok(metadata, `${name}: frontmatter missing`);
    assert.match(metadata[1], new RegExp(`^name: grimoire-${name}$`, 'm'));
    assert.match(metadata[1], /^description: .+/m);
    const userInvoked = ['refactor', 'loop'].includes(name);
    assert.equal(/^disable-model-invocation: true$/m.test(metadata[1]), userInvoked, name);
  }
});

test('local Markdown references resolve in all selected skills and entry docs', () => {
  const paths = selected.flatMap(name => markdownFiles(`skills/grimoire-${name}`));
  paths.push('README.md', 'README_zh.md');
  for (const path of paths) {
    for (const [, target] of read(path).matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(target)) continue;
      const destination = decodeURIComponent(target.split('#')[0]);
      assert.ok(existsSync(resolve(root, dirname(path), destination)), `${path} -> ${target}`);
    }
  }
});

test('selected skills are discoverable and registry entries are unique and valid', () => {
  const registry = JSON.parse(read('skills.sh.json'));
  const entries = registry.groupings.flatMap(group => group.skills);
  assert.equal(new Set(entries).size, entries.length);
  for (const name of entries) assert.ok(existsSync(join(root, 'skills', name, 'SKILL.md')), name);
  for (const name of selected) {
    assert.ok(entries.includes(`grimoire-${name}`), name);
    for (const doc of ['README.md', 'README_zh.md']) {
      assert.ok(read(doc).includes(`./${skillPath(name)}`), `${doc}: ${name}`);
    }
  }
});

test('literal JSON examples in persistent map documentation parse', () => {
  const source = markdownFiles('skills/grimoire-map').map(read).join('\n');
  const examples = [...source.matchAll(/```json\s*\n([\s\S]*?)\n```/g)];
  assert.ok(examples.length > 0);
  for (const [, example] of examples) assert.doesNotThrow(() => JSON.parse(example));
});

test('QA preserves public classification vocabularies independently of document structure', () => {
  for (const word of ['blocking', 'needs-verification', 'suggestion', 'praise']) {
    assert.ok(read(skillPath('review')).includes(`**${word}**`), word);
  }
  for (const word of ['match', 'gap', 'deviation', 'extra', 'needs-verification']) {
    assert.ok(read(skillPath('check')).includes(`**${word}**`), word);
  }
});

test('map wire example resolves its inventory and reproduces its snapshot fingerprint', () => {
  const source = read('skills/grimoire-map/references/wire-format.md');
  const example = source.match(/```json\s*\n([\s\S]*?)\n```/);
  assert.ok(example);
  const bundle = JSON.parse(example[1]);
  const index = bundle['index.json'];
  const inventory = bundle[index.inventory];
  assert.ok(inventory, 'inventory path is map-root relative');
  assert.equal(index.schemaVersion, 1);
  assert.equal(inventory.schemaVersion, 1);
  assert.equal(index.snapshot.id, inventory.snapshotId);
  assert.equal(index.snapshot.algorithm, 'sha256-path-hash-v1');
  assert.deepEqual(inventory.pages, []);
  const entries = [...inventory.entries].sort((a, b) => Buffer.compare(Buffer.from(a.path), Buffer.from(b.path)));
  const pairs = entries.map(entry => [entry.path, entry.hash]);
  assert.equal(index.snapshot.sourceFingerprint, createHash('sha256').update(JSON.stringify(pairs)).digest('hex'));
  assert.equal(index.coverage.included, entries.length);
  for (const status of ['inspected', 'inventoried-only', 'partial', 'blocked']) {
    assert.equal(index.coverage[status], entries.filter(entry => entry.coverage === status).length);
  }
  assert.equal(index.coverage.unclassified, entries.filter(entry => entry.moduleId === null).length);
});

test('README suite catalogs match all registered skill groupings and invocation metadata', () => {
  const groupings = JSON.parse(read('skills.sh.json')).groupings;
  const suiteHeadings = {
    Grimoire: '### 🔮 Grimoire',
    Paper: '### 📄 Paper',
    Common: '### 🧰 Common',
  };
  for (const [doc, userBadge, autoBadge] of [
    ['README.md', '`👤 User`', '`🤖 Auto`'],
    ['README_zh.md', '`👤 用户调用`', '`🤖 自动调用`'],
  ]) {
    const source = read(doc);
    const sections = Object.fromEntries(
      groupings.map(group => {
        const heading = suiteHeadings[group.title];
        assert.ok(heading, `unmapped suite heading for ${group.title}`);
        assert.ok(source.includes(heading), `${doc}: missing ${heading}`);
        return [group.title, source.split(heading)[1].split(/^#{2,3} /m)[0]];
      })
    );
    for (const group of groupings) {
      for (const name of group.skills) {
        const path = `skills/${name}/SKILL.md`;
        const metadata = read(path).match(/^---\n([\s\S]*?)\n---/)[1];
        const userOnly = /^disable-model-invocation: true$/m.test(metadata);
        const link = `](./${path})`;
        for (const [title, body] of Object.entries(sections)) {
          assert.equal(body.split(link).length - 1, title === group.title ? 1 : 0, `${doc}: ${name} in ${title}`);
        }
        const row = sections[group.title].split('\n').find(line => line.includes(link));
        assert.ok(row, `${doc}: table row missing for ${name}`);
        assert.ok(row.includes(userOnly ? userBadge : autoBadge), `${doc}: ${name} invocation badge`);
        assert.ok(!row.includes(userOnly ? autoBadge : userBadge), `${doc}: ${name} conflicting badge`);
      }
    }
  }
});

test('refactoring guidance is nested under Workflows', () => {
  for (const [doc, workflows, refactoring] of [
    ['README.md', '## 🧭 Workflows', '### Repository-Scale Refactoring (`Grimoire`)'],
    ['README_zh.md', '## 🧭 工作流速览', '### 大型代码库改造（`Grimoire`）'],
  ]) {
    const source = read(doc);
    assert.ok(source.includes(workflows), doc);
    assert.ok(source.split(workflows)[1].split(/^## /m)[0].includes(refactoring), doc);
  }
});

test('LOC targets require an explicit user goal and cannot silently become acceptance gates', () => {
  for (const name of ['refactor', 'simplify']) {
    const source = read(skillPath(name));
    assert.doesNotMatch(source, /30%/);
    assert.match(source, /no default LOC reduction target/);
    assert.match(source, /only when the user explicitly requests a quantified compression goal/);
    assert.match(source, /Only an explicitly required numeric threshold is a hard gate/);
    assert.match(source, /below a user-specified aspirational LOC target may still complete/);
    assert.match(source, /(?:do not require|without requiring) a LOC baseline/);
  }
  for (const path of [
    'skills/grimoire-refactor/references/measurement.md',
    'skills/grimoire-check/references/batch-context.md',
    'README.md', 'README_zh.md',
  ]) assert.doesNotMatch(read(path), /30%/);
  const check = read('skills/grimoire-check/references/batch-context.md');
  assert.match(check, /missed required threshold is a gap/);
  assert.match(check, /missed aspirational target is a reported shortfall/);
  assert.match(check, /Do not invent a target or promote an aspiration into a requirement/);
  assert.match(read('skills/grimoire-refactor/references/coordination.md'), /targets with source and aspirational\/required status/);
});

test('zero and non-code baselines do not fabricate percentage achievement', () => {
  const source = read('skills/grimoire-refactor/references/measurement.md');
  assert.match(source, /For B = 0, report percentage not applicable, never 100%/);
  assert.match(source, /target T% achieved when F <= \(1 - T \/ 100\) \* B/);
  assert.match(source, /Non-code repositories need a relevant agreed content metric/);
  assert.match(source, /explicit incompatible numeric requirement needs clarification/);
});

test('refactoring children inherit no-write and persistence restrictions', () => {
  for (const name of ['improve', 'simplify']) {
    const source = read(skillPath(name));
    assert.match(source, /Under orchestration, the caller's execution contract takes precedence over this skill's standalone defaults/, name);
    assert.match(source, /persistence remains permission-gated/, name);
  }
  const map = read(skillPath('map'));
  assert.match(map, /within that scope and any write restrictions/);
  assert.match(map, /Under orchestration, the caller must pass through that authorization/);
  assert.match(map, /If persistence is not authorized, return results inline, not files/);
  const source = read(skillPath('refactor'));
  assert.match(source, /Before any writes/);
  assert.match(source, /create no map, ledger, or report files/);
  assert.match(source, /Pass these restrictions to every child skill/);
  assert.match(source, /Implementation, numeric achievement, and dry passes are not audit gates/);
});

test('map navigation is read-only and map persistence requires an explicit request', () => {
  const source = read(skillPath('map'));
  assert.match(source, /For ordinary code-navigation questions, inspect only what is needed and return source-backed locations, relationships, and uncertainty/);
  assert.match(source, /Do not create, refresh, repair, or clean map files/);
  assert.match(source, /verify relevant claims against current source/);
  assert.match(source, /Stop when the question is answered; the map-building procedure below is not a prerequisite/);
  assert.match(source, /only when the user explicitly requests creating or updating a map/);
  assert.match(source, /calling this skill or supplying an artifact path alone does not grant it/);
  assert.doesNotMatch(source, /Standalone, persist/);
});

test('refactor uses risk-driven rechecks without weakening integrated acceptance', () => {
  const source = read(skillPath('refactor'));
  assert.match(source, /a first full-scope recheck is mandatory after the planned backlog is integrated/);
  assert.match(source, /Require a second full-scope pass with different lenses if the first finds actionable issues or cross-module risk is high/);
  assert.match(source, /Record the evidence for requiring or skipping that pass/);
  assert.match(source, /Resolve findings and recheck affected paths and seams after fixes/);
  assert.match(source, /Changes invalidate affected evidence, not a fixed clean-pass count/);
  assert.match(source, /For bounded work,[^\n]*do not rescan unrelated modules or require two full-scope passes/);
  assert.match(source, /full requested coverage, no unresolved actionable work/);
  assert.doesNotMatch(source, /two consecutive full-scope|A code change resets the count/);
  const coordination = read('skills/grimoire-refactor/references/coordination.md');
  assert.match(coordination, /recheck records .*rationale for further passes/);
  assert.doesNotMatch(coordination, /dry-pass count/);
  assert.match(source, /conflict-free merging and worker summaries do not establish acceptance/);
  assert.match(source, /unavailable required checks remain unresolved/);
});

test('improve ranks maintenance friction without treating hotspots as defects', () => {
  const source = read(skillPath('improve'));
  assert.match(source, /When no scope is specified, start discovery with recent Git change hotspots/);
  assert.match(source, /otherwise keep history analysis within the requested scope/);
  assert.match(source, /not as proof of defects or a substitute for requested coverage/);
  assert.match(source, /If history is absent or shallow, state the limitation/);
  const dimensions = read('skills/grimoire-improve/references/dimensions.md');
  for (const lens of ['Change frequency', 'Change coupling', 'Navigation cost', 'State ownership', 'Testability']) {
    assert.ok(dimensions.includes(`| ${lens}`), lens);
  }
  assert.match(dimensions, /Prioritize frequent changes .*maintenance friction/);
  assert.match(dimensions, /Sharing a commit does not establish one change driver/);
  assert.match(dimensions, /one clear authoritative owner/);
  assert.match(dimensions, /verified through stable boundaries/);
});

test('scan costs follow task scope without weakening full-scope coverage', () => {
  const map = read(skillPath('map'));
  assert.match(map, /Function: inspect the function and necessary callers, contracts, and tests/);
  assert.match(map, /Module: inspect its internals and adjacent dependencies\/consumers/);
  assert.match(map, /Subsystem: fully scan the specified subsystem and inspect its external seams/);
  assert.match(map, /Deep whole-repository refactor: cover every first-party module and cross-module seam/);
  assert.match(map, /Never replace a broader map with a narrower scan/);
  assert.match(map, /unrelated preserved evidence retains its original freshness\/provenance/);
  const simplify = read(skillPath('simplify'));
  assert.match(simplify, /No map or other skill is required/);
  assert.match(simplify, /a function and necessary callers\/contracts\/tests/);
  assert.match(simplify, /a module's internals and adjacent dependencies\/consumers/);
  assert.match(simplify, /every module and seam in a specified subsystem/);
  assert.match(simplify, /full first-party repository for deep whole-repository work/);
  assert.match(simplify, /bounded work rechecks changed paths and affected relationships, not unrelated modules/);
  const refactor = read(skillPath('refactor'));
  assert.match(refactor, /Pass the selected scan scope to every child skill/);
  assert.match(refactor, /every first-party module and cross-module seam for deep whole-repository work/);
  assert.match(refactor, /For subsystem\/repository scans, require file-level coverage/);
  assert.match(refactor, /function-level observations may leave the containing file partial/);
});

test('HTML reporting is opt-in without losing finding evidence', () => {
  const source = read(skillPath('improve'));
  assert.match(source, /concise text or Markdown/);
  assert.match(source, /For explicitly requested HTML, read/);
  const report = read('skills/grimoire-improve/references/report-template.md');
  assert.match(report, /Read only when HTML output is explicitly requested/);
  assert.match(report, /only the designated writer publishes/);
  assert.match(report, /Escape all repository text/);
});

test('illustrations preserve visibility and do not equate diagram shape with structure', () => {
  const examples = read('skills/grimoire-simplify/references/examples.md');
  const stateExample = examples.split('## 2. Collapse duplicated state')[1].split('## 3.')[0];
  assert.match(stateExample, /private isOpen = false/);
  assert.match(stateExample, /private get isOpen\(\)/);
  assert.match(stateExample, /own-property enumeration, serialization, or descriptors/);
  const diagrams = read('skills/grimoire-improve/references/mermaid-conventions.md');
  assert.match(diagrams, /Identical high-level shapes can hide structural changes/);
});
