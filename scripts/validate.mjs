import { existsSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LIMITS, estimateTokens, jaccard, keywords, listSkills, parseFrontmatter } from './lib.mjs';

const rel = (root, file) => relative(root, file).split(sep).join('/');

function sectionLines(body, heading) {
  const lines = body.split('\n');
  const start = lines.findIndex((l) => l.trim() === heading);
  if (start === -1) return null;
  const out = [];
  for (let i = start + 1; i < lines.length && !/^##\s/.test(lines[i]); i++) out.push(lines[i]);
  return { start, text: out.join('\n') };
}

export function validatePack(root) {
  const errors = [];
  const add = (file, line, message) => errors.push({ file: rel(root, file), line, message });
  const skills = listSkills(root);
  const parsed = [];
  let packTokens = 0;

  if (skills.length === 0) add(join(root, 'skills'), 1, 'no skills found');

  for (const s of skills) {
    if (s.raw === null) {
      add(s.file, 1, 'SKILL.md is missing');
      continue;
    }
    const fm = parseFrontmatter(s.raw);
    if (!fm.ok) {
      add(s.file, fm.line, fm.error);
      continue;
    }
    const { name, description } = fm.data;
    const lineOf = (k) => fm.keyLines[k] || 1;
    if (!name) add(s.file, 1, 'frontmatter is missing "name"');
    if (!description) add(s.file, 1, 'frontmatter is missing "description"');
    if (name && !LIMITS.nameRe.test(name)) add(s.file, lineOf('name'), `name "${name}" must match ${LIMITS.nameRe}`);
    if (name && name !== s.folder) add(s.file, lineOf('name'), `name "${name}" does not match folder "${s.folder}"`);
    if (description) {
      if (description.length > LIMITS.descriptionChars) {
        add(s.file, lineOf('description'), `description is ${description.length} chars (limit ${LIMITS.descriptionChars})`);
      }
      if (!description.startsWith('Use when')) add(s.file, lineOf('description'), 'description must start with "Use when"');
    }

    const tokens = estimateTokens(fm.body);
    packTokens += tokens;
    if (tokens > LIMITS.bodyTokens) {
      add(s.file, fm.bodyStartLine, `body is ~${tokens} estimated tokens (limit ${LIMITS.bodyTokens})`);
    }

    const output = sectionLines(fm.body, '## Output');
    if (!output) add(s.file, fm.bodyStartLine, 'missing "## Output" section');
    else if (!/docs\/[A-Za-z0-9_.<>{}-]/.test(output.text)) {
      add(s.file, fm.bodyStartLine + output.start, '"## Output" section must name a docs/ path');
    }

    fm.body.split('\n').forEach((line, idx) => {
      for (const m of line.matchAll(/\[[^\]]*\]\(([^)\s]+)[^)]*\)/g)) {
        const target = m[1];
        if (/^([a-z]+:|#)/i.test(target)) continue;
        const path = resolve(dirname(s.file), decodeURI(target.split('#')[0]));
        if (!existsSync(path)) add(s.file, fm.bodyStartLine + idx, `broken relative link: ${target}`);
      }
    });

    if (name && description) parsed.push({ name, file: s.file, line: lineOf('description'), words: keywords(description) });
  }

  for (let i = 0; i < parsed.length; i++) {
    for (let j = i + 1; j < parsed.length; j++) {
      const score = jaccard(parsed[i].words, parsed[j].words);
      if (score > LIMITS.maxOverlap) {
        add(parsed[j].file, parsed[j].line,
          `trigger overlap ${score.toFixed(2)} between "${parsed[i].name}" and "${parsed[j].name}" (limit ${LIMITS.maxOverlap})`);
      }
    }
  }

  if (packTokens > LIMITS.packTokens) add(join(root, 'skills'), 1, `pack is ~${packTokens} estimated tokens (limit ${LIMITS.packTokens})`);

  return { errors, skills: skills.length, packTokens };
}

export function formatError(e) {
  return `${e.file}:${e.line}: ${e.message}`;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..'));
  const { errors, skills, packTokens } = validatePack(root);
  for (const e of errors) console.error(formatError(e));
  if (errors.length) {
    console.error(`\n${errors.length} error(s) in ${skills} skill(s)`);
    process.exit(1);
  }
  console.log(`ok: ${skills} skills, ~${packTokens} estimated tokens`);
}
