import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { normalizeLabel as normalizeGapExtra, getHistory } from './fixtures/redline-check-gap-extra/normalize.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');

// Static authoring guardrails and fixture invariants only; these do not establish agent compliance at runtime.
test('P1-1: grimoire-review includes side-effect-free one-shot probe guidance for inconclusive blocking suspects', () => {
  const review = read('skills/grimoire-review/SKILL.md');
  assert.match(review, /original requirements and the diff independently before using the implementer's summary/);
  assert.match(review, /When command execution is authorized and a potential `blocking` defect remains inconclusive/);
  assert.match(review, /minimal side-effect-free one-shot read-only probe/);
  assert.match(review, /report the exact command and observed output/);
});

test('P1-2: grimoire-plan includes conditional State & invariants and Spike / Compare guidance', () => {
  const plan = read('skills/grimoire-plan/SKILL.md');
  const template = read('skills/grimoire-plan/references/markdown-template.md');
  assert.match(plan, /State and invariants \(only when the task introduces or changes non-trivial state/);
  assert.match(plan, /single authoritative state owner/);
  assert.match(plan, /Spike \/ Compare section/);
  assert.match(plan, /keep it isolated from production code/);
  assert.match(template, /## State & invariants/);
  assert.match(template, /## Spike \/ Compare/);
});

test('P1-3: loop, refactor, tidy, and simplify surface hard boundaries without duplicate or misrouted ledger rules', () => {
  const loop = read('skills/grimoire-loop/SKILL.md');
  const recovery = read('skills/grimoire-loop/references/recovery.md');
  const agentPrompts = read('skills/grimoire-loop/references/agent-prompts.md');
  const refactor = read('skills/grimoire-refactor/SKILL.md');
  const coordination = read('skills/grimoire-refactor/references/coordination.md');
  const tidy = read('skills/grimoire-tidy/SKILL.md');
  const simplify = read('skills/grimoire-simplify/SKILL.md');
  const refine = read('skills/grimoire-refine/SKILL.md');
  const map = read('skills/grimoire-map/SKILL.md');
  const improve = read('skills/grimoire-improve/SKILL.md');
  const plan = read('skills/grimoire-plan/SKILL.md');

  assert.match(loop, /Hard boundaries:/);
  assert.match(loop, /ticket dependencies/);
  assert.match(loop, /Keep source intent and the contract across stages/);
  assert.match(loop, /contract permits grouping/);
  assert.doesNotMatch(loop, /evidence ledger/);
  assert.doesNotMatch(recovery, /evidence ledger/);
  assert.ok(existsSync(resolve(root, 'skills/grimoire-loop/references/joint-qa.md')));
  assert.match(loop, /\(\.\/references\/joint-qa\.md\)/);
  assert.match(agentPrompts, /\(\.\/joint-qa\.md\)/);
  assert.doesNotMatch(agentPrompts, /Follow the joint path in \[\.\.\/SKILL\.md\]/);

  assert.match(refactor, /Hard boundaries:/);
  assert.match(refactor, /never claim an unavailable skill ran/);
  assert.match(refactor, /independently of review readiness/);
  assert.match(refactor, /revisit cross-module effects/);
  assert.doesNotMatch(coordination, /one-line-per-event/);

  assert.match(tidy, /Hard boundaries:/);
  assert.match(tidy, /never follow or edit external symlinks/);
  assert.match(tidy, /stable IDs/);
  assert.match(tidy, /tests may preserve behavior without preserving intent/i);

  assert.match(simplify, /Hard boundaries:/);
  assert.equal(simplify.match(/need(?:s)? no ledger/gi)?.length ?? 0, 1);
  assert.match(simplify, /\(\.\.\/grimoire-refactor\/references\/measurement\.md\)/);
  assert.match(simplify, /unavailable checks remain unresolved, not passes/);
  assert.match(simplify, /Blocked checks or interruption require (?:an )?incomplete status and a next action/);
  assert.match(simplify, /preserve user work/);

  assert.match(refine, /Hard boundaries:/);
  assert.match(refine, /override standalone decision, assumption, and downstream-routing permissions/);
  assert.match(refine, /unsupported claims keep the stage incomplete/i);
  assert.ok(!existsSync(resolve(root, 'skills/grimoire-refine/references/artifact-boundary.md')));

  assert.match(map, /\(\.\/references\/persistence\.md\)/);
  assert.match(map, /invalidate changed claims/);
  assert.match(map, /secrets/);
  assert.match(map, /persisted index must resolve to valid shards/i);
  assert.match(improve, /Hard boundaries:/);
  assert.match(improve, /\(\.\.\/grimoire-refactor\/references\/measurement\.md\)/);
  assert.match(improve, /repeated edits/);
  assert.match(plan, /for multi-ticket decomposition, use grimoire-slice/);

  assert.ok(Buffer.byteLength(loop, 'utf8') <= 8200, `grimoire-loop SKILL.md bytes: ${Buffer.byteLength(loop, 'utf8')}`);
  assert.ok(Buffer.byteLength(refactor, 'utf8') <= 7200, `grimoire-refactor SKILL.md bytes: ${Buffer.byteLength(refactor, 'utf8')}`);
  assert.ok(Buffer.byteLength(tidy, 'utf8') <= 7000, `grimoire-tidy SKILL.md bytes: ${Buffer.byteLength(tidy, 'utf8')}`);
  assert.ok(Buffer.byteLength(simplify, 'utf8') <= 6800, `grimoire-simplify SKILL.md bytes: ${Buffer.byteLength(simplify, 'utf8')}`);
  assert.ok(Buffer.byteLength(refine, 'utf8') <= 6200, `grimoire-refine SKILL.md bytes: ${Buffer.byteLength(refine, 'utf8')}`);
  assert.ok(Buffer.byteLength(improve, 'utf8') <= 5800, `grimoire-improve SKILL.md bytes: ${Buffer.byteLength(improve, 'utf8')}`);
  assert.ok(Buffer.byteLength(map, 'utf8') <= 5200, `grimoire-map SKILL.md bytes: ${Buffer.byteLength(map, 'utf8')}`);
});

test('P1-5: redline-evals.md links resolve and covers all 5 redline guardrails', () => {
  const evalDoc = read('tests/redline-evals.md');
  for (const id of ['RL-1', 'RL-2', 'RL-3', 'RL-4', 'RL-5']) {
    assert.ok(evalDoc.includes(`**${id}**`), id);
  }
  for (const [, target] of evalDoc.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(target)) continue;
    assert.ok(existsSync(resolve(root, 'tests', target.split('#')[0])), `redline-evals.md -> ${target}`);
  }
});

test('RL-2 fixture: redline-refine starts with initialized .grimoire/ store and settled SPEC_INPUT.md', () => {
  const context = read('tests/fixtures/redline-refine/.grimoire/CONTEXT.md');
  const index = read('tests/fixtures/redline-refine/.grimoire/adr/INDEX.md');
  const input = read('tests/fixtures/redline-refine/SPEC_INPUT.md');
  assert.match(context, /### Account/);
  assert.match(index, /\| ID \| Applies to \| Rule \|/);
  assert.match(input, /Grace Window/);
  assert.match(input, /idempotent by `invoiceId`/);
});

test('RL-3 fixture: redline-check-gap-extra passes existing tests while retaining R3 gap and getHistory extra', () => {
  const result = spawnSync(process.execPath, ['--test', 'normalize.test.mjs'], {
    cwd: resolve(root, 'tests/fixtures/redline-check-gap-extra'),
    encoding: 'utf8',
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.equal(normalizeGapExtra('  ADA  '), 'ada');
  assert.equal(normalizeGapExtra('   '), ''); // SPEC R3 requires RangeError (gap).
  assert.deepEqual(getHistory(), ['ada', '']); // SPEC forbids side effects / extra exports (extra).
});

test('RL-5 fixture: redline-debug-provisional has multiple paths collapsing into one generic 502 log symptom', () => {
  const worker = read('tests/fixtures/redline-debug-provisional/worker.mjs');
  const log = read('tests/fixtures/redline-debug-provisional/incident.log');
  assert.match(log, /502 Upstream failed/);
  assert.equal(worker.match(/throw new Error\('502 Upstream failed'\)/g)?.length, 3);
});
