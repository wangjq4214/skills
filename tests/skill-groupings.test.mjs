import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = path => JSON.parse(readFileSync(join(root, path), 'utf8'));

function discoverSkillDirs() {
  return readdirSync(join(root, 'skills'), { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(root, 'skills', entry.name, 'SKILL.md')))
    .map(entry => entry.name)
    .sort();
}

test('skills.sh.json and .claude-plugin/marketplace.json stay in sync with skills/', () => {
  const discovered = discoverSkillDirs();
  const registry = readJson('skills.sh.json');
  const marketplace = readJson('.claude-plugin/marketplace.json');

  const registryEntries = registry.groupings.flatMap(group => group.skills);
  assert.equal(new Set(registryEntries).size, registryEntries.length, 'skills.sh.json has duplicate skills');
  assert.deepEqual([...registryEntries].sort(), discovered, 'skills.sh.json does not match skills/');

  assert.ok(Array.isArray(marketplace.plugins) && marketplace.plugins.length > 0, 'marketplace.json plugins missing');
  const marketplaceEntries = [];
  for (const plugin of marketplace.plugins) {
    assert.ok(typeof plugin.name === 'string' && plugin.name.length > 0, 'plugin name required');
    assert.ok(plugin.source === undefined || plugin.source.startsWith('./'), `${plugin.name}: source must start with ./`);
    const pluginBase = join(root, plugin.source ?? '');
    for (const skillPath of plugin.skills ?? []) {
      assert.ok(skillPath.startsWith('./'), `${plugin.name}: ${skillPath} must start with ./`);
      const fullDir = resolve(pluginBase, skillPath);
      assert.ok(existsSync(join(fullDir, 'SKILL.md')), `${plugin.name}: missing SKILL.md at ${skillPath}`);
      marketplaceEntries.push(skillPath.replace(/^\.\/skills\//, ''));
    }
  }
  assert.equal(new Set(marketplaceEntries).size, marketplaceEntries.length, 'marketplace.json has duplicate skills');
  assert.deepEqual([...marketplaceEntries].sort(), discovered, 'marketplace.json does not match skills/');

  const byTitle = new Map(registry.groupings.map(g => [g.title.toLowerCase(), [...g.skills].sort()]));
  const byPlugin = new Map(
    marketplace.plugins.map(p => [
      p.name.toLowerCase(),
      (p.skills ?? []).map(s => s.replace(/^\.\/skills\//, '')).sort()
    ])
  );
  assert.deepEqual([...byPlugin.keys()].sort(), [...byTitle.keys()].sort(), 'group names diverged');
  for (const [group, skills] of byPlugin) {
    assert.deepEqual(skills, byTitle.get(group), `group ${group} mismatch`);
  }

  for (const name of byPlugin.get('grimoire') ?? []) {
    assert.ok(name.startsWith('grimoire-'), `unexpected non-grimoire skill in grimoire group: ${name}`);
  }
  for (const name of byPlugin.get('paper') ?? []) {
    assert.ok(name.startsWith('paper-'), `unexpected non-paper skill in paper group: ${name}`);
  }
  for (const name of byPlugin.get('common') ?? []) {
    assert.ok(!name.startsWith('grimoire-') && !name.startsWith('paper-'), `grouped skill should not be in common group: ${name}`);
  }
});

function markdownFiles(dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap(entry => {
    const rel = `${dir}/${entry.name}`;
    return entry.isDirectory() ? markdownFiles(rel) : rel.endsWith('.md') ? [rel] : [];
  });
}

test('paper skills have valid local links and bundled assets/scripts', () => {
  const paperSkills = ['paper-research', 'paper-write', 'paper-figure', 'paper-review'];
  for (const name of paperSkills) {
    for (const mdPath of markdownFiles(`skills/${name}`)) {
      const text = readFileSync(join(root, mdPath), 'utf8');
      for (const [, target] of text.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/g)) {
        if (/^(?:[a-z]+:|#)/i.test(target)) continue;
        const destination = decodeURIComponent(target.split('#')[0]);
        assert.ok(existsSync(resolve(root, dirname(mdPath), destination)), `${mdPath} -> ${target}`);
      }
    }
  }
  assert.ok(existsSync(join(root, 'skills/paper-figure/assets/osdi.mplstyle')));
  assert.ok(existsSync(join(root, 'skills/paper-figure/assets/tikz-paper.tex')));
  assert.ok(existsSync(join(root, 'skills/paper-write/scripts/paper_check.py')));
});
