# engineering-skills-pack: lean engineering agent skills for Claude Code, Codex and Cursor

Ten small, CI-checked engineering skills — recon, spec, plan, TDD, debug, review, ship — that any coding agent loads in under 12k tokens.

```text
npx skills add NHTanvir/engineering-skills-pack
# no skills support? copy dist/AGENTS.md to your repo root
# then ask: "run codebase-recon, then spec-first"
```

## The skills

| Skill | Use it for | Writes to |
| --- | --- | --- |
| [codebase-recon](skills/codebase-recon/SKILL.md) | Learn an unfamiliar repo before changing it | `docs/notes/recon-<date>.md` |
| [spec-first](skills/spec-first/SKILL.md) | Goal, non-goals and testable acceptance criteria | `docs/specs/NNNN-slug.md` |
| [task-plan](skills/task-plan/SKILL.md) | Small ordered tasks, each with a verify command | `docs/plans/NNNN-slug.md` |
| [tdd-loop](skills/tdd-loop/SKILL.md) | Red, green, refactor, one slice per commit | plan checkboxes |
| [debug-triage](skills/debug-triage/SKILL.md) | Reproduce, localize, reduce, fix, guard test | `docs/notes/debug-<date>-slug.md` |
| [code-review](skills/code-review/SKILL.md) | Impact × likelihood ranking and a blocking rule | `docs/reviews/<branch>.md` |
| [simplify](skills/simplify/SKILL.md) | Shrink the diff, no behaviour change | `docs/notes/simplify-<date>.md` |
| [adr-write](skills/adr-write/SKILL.md) | Record a hard-to-reverse decision | `docs/adr/NNNN-slug.md` |
| [security-pass](skills/security-pass/SKILL.md) | Secrets, input validation, injection, dependency audit | `docs/reviews/security-<date>.md` |
| [ship-check](skills/ship-check/SKILL.md) | Pre-release checklist and rollback steps | `docs/releases/<version>.md` |

A typical flow: `codebase-recon` → `spec-first` → `task-plan` → `tdd-loop` → `simplify` → `code-review` → `ship-check`. Use `debug-triage`, `adr-write` and `security-pass` when the situation calls for them.

Every skill has the same sections: When to use, Steps, Output, Stop when, Anti-patterns.

## Install

| Agent | How |
| --- | --- |
| Claude Code | `/plugin marketplace add https://github.com/NHTanvir/engineering-skills-pack.git` then `/plugin install engineering-skills-pack@engineering-skills-pack` |
| Claude Code, Codex, Cursor and other agents supported by the skills CLI | `npx skills add NHTanvir/engineering-skills-pack` |
| GitHub Copilot, OpenCode, Codex, Cursor (no skills CLI) | Copy `dist/AGENTS.md` to your repository root |
| Gemini CLI | Copy `dist/AGENTS.md` to your repository root as `GEMINI.md` |
| Anything else | Copy the `skills/` folders into the agent's skills directory |

Getting `Permission denied (publickey)` from the Claude Code plugin install? Use the HTTPS URL above. See [the FAQ page](docs/faq/permission-denied-publickey-plugin-install.md).

## What CI checks

`npm run validate` fails with `file:line: message` errors when:

- `name` or `description` is missing from the frontmatter;
- `name` does not match the folder or the pattern `^[a-z0-9-]{1,64}$`;
- `description` is over 1,024 characters or does not start with "Use when";
- a skill body is over 1,200 estimated tokens (characters ÷ 4), or the pack is over 12,000;
- the `## Output` section is missing or does not name a `docs/` path;
- two descriptions share more than 50% of their keywords (Jaccard), which makes agents pick the wrong skill;
- a relative link does not resolve.

`npm run bundle` rebuilds `dist/AGENTS.md`; CI fails if the committed copy is stale. CI runs on Node 22, 24 and 26 on Ubuntu and Windows.

## Comparison

[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) has 26 skills, 10 slash commands, personas, hooks, web performance and accessibility audits, and native plugins for many hosts. This pack has 10 skills and nothing else, with a token budget, fixed output paths and an overlap check enforced in CI.

Use this pack when you want a short, testable core workflow that loads cheaply and installs as plain files into any agent. Use agent-skills when you want the full catalog with personas, hooks, web-perf and a11y audits, and native plugins per host. Full table: [docs/vs-addyosmani-agent-skills.md](docs/vs-addyosmani-agent-skills.md).

No model-based evaluation of these skills has been run yet.

## FAQ

- [How do I make Claude Code learn a codebase before changing it?](docs/faq/make-claude-code-learn-a-codebase.md)
- [Where should an AI agent save specs and plans?](docs/faq/where-to-save-specs-and-plans.md)
- [Why does my agent pick the wrong skill?](docs/faq/agent-picks-the-wrong-skill.md)
- [How many tokens do agent skills cost?](docs/faq/how-many-tokens-do-agent-skills-cost.md)
- [`git@github.com: Permission denied (publickey)` when installing a Claude Code plugin](docs/faq/permission-denied-publickey-plugin-install.md)

## Development

Requires Node 22 or later. No runtime dependencies.

```bash
npm ci
npm run lint       # markdownlint
npm run validate   # skill rules
npm test           # node:test suites
npm run bundle     # rebuild dist/AGENTS.md
```

Adding a skill: create `skills/<name>/SKILL.md` with the same five sections, run `npm run validate` and `npm run bundle`, and commit `dist/AGENTS.md`. Version 0.1 is capped at 10 skills.

## License

[MIT](LICENSE)
