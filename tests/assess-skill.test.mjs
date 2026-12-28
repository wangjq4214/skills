import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
const path = 'skills/grimoire-assess/SKILL.md';
const source = read(path);

// Static authoring checks only; these do not prove an agent's runtime compliance.
test('static: assess supports auto-invocation, is registered, and within byte budget', () => {
  const metadata = source.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(metadata, 'frontmatter missing');
  assert.match(metadata[1], /^name: grimoire-assess$/m);
  assert.match(metadata[1], /^description: .+/m);
  assert.doesNotMatch(metadata[1], /^disable-model-invocation:/m);
  assert.ok(Buffer.byteLength(source, 'utf8') <= 5200, `grimoire-assess SKILL.md bytes: ${Buffer.byteLength(source, 'utf8')}`);

  const registryEntries = JSON.parse(read('skills.sh.json')).groupings.flatMap(group => group.skills);
  assert.equal(registryEntries.filter(name => name === 'grimoire-assess').length, 1);

  const marketplaceEntries = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.flatMap(plugin => plugin.skills ?? []);
  assert.equal(marketplaceEntries.filter(entry => entry === './skills/grimoire-assess').length, 1);

  for (const doc of ['README.md', 'README_zh.md']) {
    assert.ok(read(doc).includes(`./${path}`), `${doc} missing link to ${path}`);
  }
});

test('static: assess local references resolve', () => {
  for (const [, target] of source.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(target)) continue;
    assert.ok(existsSync(resolve(root, dirname(path), target.split('#')[0])), `${path} -> ${target}`);
  }
});

test('static: assess enforces read-only boundaries, blast-radius honesty, and verdicts without nesting coordinators', () => {
  assert.match(source, /Hard boundaries:/);
  assert.match(source, /Never edit production code, tests, config, specs, tickets, plans, or persisted map files/);
  assert.match(source, /never auto-initializing `\.grimoire\/`/);
  assert.match(source, /Distinguish observed vs\. inferred edges/i);
  assert.match(source, /never nest `grimoire-loop` or `grimoire-refactor`/i);
  assert.match(source, /parallel evidence ledger/i);
  assert.match(source, /never restore disabled stages/i);
  assert.match(source, /without starting downstream workflows or implementing the proposal/);
  assert.match(source, /do not persist map files/i);
  assert.match(source, /Invoke `grimoire-record` only when a decision is settled and the user explicitly authorizes recording/);

  for (const verdict of ['go', 'go with guardrails', 'spike first', 'no-go']) {
    assert.ok(source.includes(`**${verdict}:**`), `missing verdict ${verdict}`);
  }
  for (const specialist of ['clarify', 'map', 'improve', 'review', 'record']) {
    assert.ok(source.includes(`\`grimoire-${specialist}\``), `missing grimoire-${specialist}`);
  }
});
