import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBundle } from '../scripts/bundle.mjs';
import { listSkills, normalize, parseFrontmatter } from '../scripts/lib.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const names = listSkills(repo).map((s) => parseFrontmatter(s.raw).data.name);

test('bundle contains every skill once', () => {
  const out = buildBundle(repo);
  assert.equal(names.length, 10);
  for (const name of names) {
    const headings = out.split('\n').filter((l) => l === `## ${name}`);
    assert.equal(headings.length, 1, `${name} should appear once`);
    assert.ok(out.includes(`| [${name}](#${name}) |`), `${name} missing from index`);
  }
});

test('bundle is deterministic', () => {
  assert.equal(buildBundle(repo), buildBundle(repo));
});

test('bundle rewrites template links for dist/', () => {
  const out = buildBundle(repo);
  assert.ok(!out.includes('](../../templates/'));
  assert.ok(out.includes('](../templates/spec.md)'));
});

test('dist/AGENTS.md matches the committed bundle', () => {
  const committed = normalize(readFileSync(join(repo, 'dist', 'AGENTS.md'), 'utf8'));
  assert.equal(committed, buildBundle(repo), 'run npm run bundle');
});
