import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
const path = 'skills/grimoire-hotfix/SKILL.md';
const source = read(path);

// Static authoring checks only; these do not prove an agent's runtime compliance.
test('static: hotfix supports auto-invocation, is registered, and within byte budget', () => {
  const metadata = source.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(metadata, 'frontmatter missing');
  assert.match(metadata[1], /^name: grimoire-hotfix$/m);
  assert.match(metadata[1], /^description: .+/m);
  assert.doesNotMatch(metadata[1], /^disable-model-invocation:/m);
  assert.ok(Buffer.byteLength(source, 'utf8') <= 5200, `grimoire-hotfix SKILL.md bytes: ${Buffer.byteLength(source, 'utf8')}`);

  const registryEntries = JSON.parse(read('skills.sh.json')).groupings.flatMap(group => group.skills);
  assert.equal(registryEntries.filter(name => name === 'grimoire-hotfix').length, 1);

  const marketplaceEntries = JSON.parse(read('.claude-plugin/marketplace.json')).plugins.flatMap(plugin => plugin.skills ?? []);
  assert.equal(marketplaceEntries.filter(entry => entry === './skills/grimoire-hotfix').length, 1);

  for (const doc of ['README.md', 'README_zh.md']) {
    assert.ok(read(doc).includes(`./${path}`), `${doc} missing link to ${path}`);
  }
});

test('static: hotfix local references resolve', () => {
  for (const [, target] of source.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(target)) continue;
    assert.ok(existsSync(resolve(root, dirname(path), target.split('#')[0])), `${path} -> ${target}`);
  }
});

test('static: hotfix enforces hard boundaries and orchestrates specialists without nesting loop', () => {
  assert.match(source, /Hard boundaries:/);
  assert.match(source, /never nest `grimoire-loop`/i);
  assert.match(source, /parallel evidence ledger/i);
  assert.match(source, /Causal evidence via `grimoire-debug` before production writes/i);
  assert.match(source, /never report provisional containment as root-cause resolution/i);
  assert.match(source, /Forbid opportunistic refactoring/i);
  assert.match(source, /never restore disabled stages/i);
  assert.match(source, /Report `unverified` if re-verifying the original triggering scenario is unavailable or prohibited/);
  assert.match(source, /Never auto-commit, push, deploy/);
  assert.match(source, /Do not persist map files or scan unrelated subsystems/);
  assert.match(source, /Skip with zero overhead when no files changed/);
  assert.match(source, /invoke `grimoire-record` only with explicit recording authorization/);
  assert.match(source, /\*\*mitigated:\*\*/);
  assert.match(source, /\*\*resolved:\*\*/);

  for (const specialist of ['debug', 'map', 'implement', 'test', 'review', 'check', 'record']) {
    assert.ok(source.includes(`\`grimoire-${specialist}\``), `missing grimoire-${specialist}`);
  }
});
