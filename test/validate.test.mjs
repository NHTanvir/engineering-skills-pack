import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validatePack, formatError } from '../scripts/validate.mjs';
import { parseFrontmatter, estimateTokens, jaccard, keywords } from '../scripts/lib.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..');
const goodPack = join(here, 'fixtures', 'good-pack');

function copyGood(t) {
  const dir = mkdtempSync(join(tmpdir(), 'esp-'));
  cpSync(goodPack, dir, { recursive: true });
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function writeSkill(root, folder, text) {
  mkdirSync(join(root, 'skills', folder), { recursive: true });
  writeFileSync(join(root, 'skills', folder, 'SKILL.md'), text);
}

const skill = (name, description, extra = '') =>
  `---\nname: ${name}\ndescription: ${description}\n---\n\n# ${name}\n\n${extra}\n## Output\n\n\`docs/notes/${name}.md\`\n`;

test('real pack passes', () => {
  const { errors, skills, packTokens } = validatePack(repo);
  assert.deepEqual(errors.map(formatError), []);
  assert.equal(skills, 10);
  assert.ok(packTokens < 12000);
});

test('good fixture pack passes', () => {
  assert.deepEqual(validatePack(goodPack).errors, []);
});

test('missing frontmatter fails with file and line 1', (t) => {
  const root = copyGood(t);
  writeFileSync(join(root, 'skills', 'beta-two', 'SKILL.md'), '# Beta two\n\n## Output\n\n`docs/x.md`\n');
  const { errors } = validatePack(root);
  assert.equal(errors.length, 1);
  assert.equal(formatError(errors[0]), 'skills/beta-two/SKILL.md:1: missing frontmatter: first line must be ---');
});

test('name and folder mismatch fails', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', skill('beta-three', 'Use when deploying containers to a staging cluster.'));
  const { errors } = validatePack(root);
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, /does not match folder "beta-two"/);
  assert.equal(errors[0].line, 2);
});

test('invalid name pattern fails', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'Bad_Name', skill('Bad_Name', 'Use when renaming things carefully.'));
  const { errors } = validatePack(root);
  assert.ok(errors.some((e) => /must match/.test(e.message)));
});

test('description over 1024 chars fails', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', skill('beta-two', `Use when ${'staging '.repeat(130)}`));
  const { errors } = validatePack(root);
  assert.ok(errors.some((e) => /description is \d+ chars \(limit 1024\)/.test(e.message)));
});

test('description not starting with "Use when" fails', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', skill('beta-two', 'Deploys containers to a staging cluster.'));
  const { errors } = validatePack(root);
  assert.ok(errors.some((e) => /must start with "Use when"/.test(e.message)));
});

test('token budget exceeded fails and reports estimate vs limit', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', skill('beta-two', 'Use when deploying containers to a staging cluster.', `${'word '.repeat(1000)}\n`));
  const { errors } = validatePack(root);
  const err = errors.find((e) => /estimated tokens/.test(e.message));
  assert.ok(err);
  assert.match(err.message, /body is ~\d+ estimated tokens \(limit 1200\)/);
});

test('missing output section fails', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', '---\nname: beta-two\ndescription: Use when deploying containers to a staging cluster.\n---\n\n# Beta\n');
  const { errors } = validatePack(root);
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, /missing "## Output" section/);
});

test('output section without docs path fails', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', '---\nname: beta-two\ndescription: Use when deploying containers to a staging cluster.\n---\n\n## Output\n\nA file somewhere.\n');
  const { errors } = validatePack(root);
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, /must name a docs\/ path/);
  assert.equal(errors[0].line, 6);
});

test('trigger overlap detected as one error naming both skills', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', skill('beta-two', 'Use when parsing configuration files written in an unfamiliar format.'));
  const { errors } = validatePack(root);
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, /trigger overlap 1\.00 between "alpha-one" and "beta-two"/);
});

test('broken relative link fails with its line', (t) => {
  const root = copyGood(t);
  writeSkill(root, 'beta-two', skill('beta-two', 'Use when deploying containers to a staging cluster.', 'See [x](../../templates/missing.md) and [web](https://example.com).\n'));
  const { errors } = validatePack(root);
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, /broken relative link: \.\.\/\.\.\/templates\/missing\.md/);
  assert.equal(errors[0].line, 8);
});

test('missing SKILL.md in a skill folder fails', (t) => {
  const root = copyGood(t);
  mkdirSync(join(root, 'skills', 'empty'));
  const { errors } = validatePack(root);
  assert.equal(formatError(errors[0]), 'skills/empty/SKILL.md:1: SKILL.md is missing');
});

test('frontmatter parser handles CRLF and folded strings', () => {
  const fm = parseFrontmatter('---\r\nname: x\r\ndescription: >\r\n  Use when a\r\n  b happens.\r\n---\r\nbody\r\n');
  assert.equal(fm.ok, true);
  assert.equal(fm.data.description, 'Use when a b happens.');
  assert.equal(fm.body, 'body\n');
});

test('token estimate and jaccard helpers', () => {
  assert.equal(estimateTokens('abcde'), 2);
  assert.equal(jaccard(keywords('alpha beta gamma'), keywords('alpha beta delta')), 0.5);
  assert.ok(!keywords('use when the code').has('when'));
});
