import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const LIMITS = {
  nameRe: /^[a-z0-9-]{1,64}$/,
  descriptionChars: 1024,
  bodyTokens: 1200,
  packTokens: 12000,
  maxOverlap: 0.5,
};

const STOP = new Set(`a an and are as at be before by can do for from has have how i if in into is it its me my no not of on or our so than that the their them then this to up use was we what when where which while who why will with without you your
after any all also just more need needs only own should some such there these they those want wants work`.split(/\s+/));

export function normalize(text) {
  return text.replace(/\r\n?/g, '\n');
}

export function parseFrontmatter(raw) {
  const text = normalize(raw);
  const lines = text.split('\n');
  if (lines[0] !== '---') return { ok: false, error: 'missing frontmatter: first line must be ---', line: 1 };
  const end = lines.indexOf('---', 1);
  if (end === -1) return { ok: false, error: 'frontmatter is not closed with ---', line: 1 };
  const data = {};
  const keyLines = {};
  let i = 1;
  while (i < end) {
    const m = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) {
      i++;
      continue;
    }
    const [, key, rest] = m;
    keyLines[key] = i + 1;
    if (rest === '>' || rest === '|' || rest === '>-' || rest === '|-') {
      const parts = [];
      i++;
      while (i < end && (/^\s+\S/.test(lines[i]) || lines[i].trim() === '')) {
        parts.push(lines[i].trim());
        i++;
      }
      data[key] = rest.startsWith('>') ? parts.filter(Boolean).join(' ') : parts.join('\n').trim();
      continue;
    }
    data[key] = rest.replace(/^(['"])(.*)\1$/, '$2').trim();
    i++;
  }
  const body = lines.slice(end + 1).join('\n');
  return { ok: true, data, keyLines, body, bodyStartLine: end + 2 };
}

export function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

export function keywords(text) {
  const words = text.toLowerCase().match(/[a-z0-9][a-z0-9-]*/g) || [];
  return new Set(words.filter((w) => w.length > 2 && !STOP.has(w)));
}

export function jaccard(a, b) {
  if (a.size === 0 && b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

export function listSkills(root) {
  const dir = join(root, 'skills');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => statSync(join(dir, name)).isDirectory())
    .sort()
    .map((folder) => {
      const file = join(dir, folder, 'SKILL.md');
      const raw = existsSync(file) ? readFileSync(file, 'utf8') : null;
      return { folder, file, raw };
    });
}
