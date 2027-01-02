import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
const path = 'skills/grimoire-help/SKILL.md';
const source = read(path);

// Static authoring checks only; these do not prove an agent's runtime routing compliance.
test('static: help supports auto-invocation, is registered, and within byte budget', () => {
  const metadata = source.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(metadata, 'frontmatter missing');
  assert.match(metadata[1], /^name: grimoire-help$/m);
  assert.match(metadata[1], /^description: .+/m);
  assert.doesNotMatch(metadata[1], /^disable-model-invocation:/m);
  assert.ok(Buffer.byteLength(source, 'utf8') <= 3800, `grimoire-help SKILL.md bytes: ${Buffer.byteLength(source, 'utf8')}`);

  const registryEntries = JSON.parse(read('skills.sh.json')).groupings.flatMap(group => group.skills);
  assert.equal(registryEntries.filter(name => name === 'grimoire-help').length, 1);

  const marketplaceEntries = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.flatMap(plugin => plugin.skills ?? []);
  assert.equal(marketplaceEntries.filter(entry => entry === './skills/grimoire-help').length, 1);

  for (const doc of ['README.md', 'README_zh.md']) {
    assert.ok(read(doc).includes(`./${path}`), `${doc} missing link to ${path}`);
  }
});

test('static: help local references resolve and target only orchestrators', () => {
  const targets = [];
  for (const [, target] of source.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(target)) continue;
    assert.ok(existsSync(resolve(root, dirname(path), target.split('#')[0])), `${path} -> ${target}`);
    targets.push(target);
  }

  const orchestrators = ['onboard', 'assess', 'refine', 'loop', 'hotfix', 'optimize', 'ship', 'refactor', 'init', 'tidy'];
  for (const name of orchestrators) {
    assert.ok(targets.includes(`../grimoire-${name}/SKILL.md`), `missing orchestrator link grimoire-${name}`);
  }

  const autoSpecialists = ['clarify', 'record', 'spec', 'slice', 'plan', 'debug', 'implement', 'test', 'review', 'check', 'map', 'improve', 'simplify'];
  for (const name of autoSpecialists) {
    assert.ok(!targets.includes(`../grimoire-${name}/SKILL.md`), `help must not route directly to specialist grimoire-${name}`);
  }
});

test('static: help enforces router-only boundaries and graceful handoff', () => {
  assert.match(source, /## Hard boundaries/);
  assert.match(source, /Advisor and router only \(read-only\):/);
  assert.match(source, /Single handoff, no wrapper:/);
  assert.match(source, /Route to at most one orchestrator per invocation/);
  assert.match(source, /Never chain multiple orchestrators/);
  assert.match(source, /No permission expansion:/);
  assert.match(source, /Never improvise unavailable targets:/);
  assert.match(source, /Menu only:/);
  assert.match(source, /Gather context before deciding \(read-only\):/);
  assert.match(source, /Do not rely on prompt wording alone/);
  assert.match(source, /Git \/ working tree:/);
  assert.match(source, /`\.grimoire\/` state:/);
  assert.match(source, /cite the concrete signals observed/);
  assert.match(source, /Advice requested or ambiguous \/ multi-workflow fit/);
  assert.match(source, /No orchestrator needed/);
  assert.match(source, /never route directly to auto specialists/i);
});
