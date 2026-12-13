# engineering-skills-pack vs addyosmani/agent-skills

[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) is a large, popular skill catalog. This pack is a deliberately smaller alternative. Facts about agent-skills below are as of 2026-12-13.

| | addyosmani/agent-skills | engineering-skills-pack |
| --- | --- | --- |
| Skills | 26 `SKILL.md` workflows | 10 skills |
| Slash commands, personas, hooks | Yes (10 slash commands, agent personas, hooks) | None, skills only |
| Web performance and accessibility audits | Yes | No |
| Native plugin folders per host | Claude Code, Codex, Gemini, OpenCode and more | `.claude-plugin` only; other hosts use the skills CLI or `dist/AGENTS.md` |
| Learning phase before planning | No dedicated skill (open issue #15) | `codebase-recon` |
| Fixed paths for specs and plans | Not fixed (open issue #50) | Every skill names one `docs/` path; CI enforces it |
| Trigger overlap check | Overlap between persona and skill reported (issue #173) | CI fails when two descriptions overlap above 0.5 Jaccard |
| Review ranking | Ranked by consequence only (issue #436) | Impact × likelihood matrix; only high-impact, likely findings block |
| Token budget | Not enforced | Body ≤ 1,200 and pack < 12,000 estimated tokens, enforced in CI |
| One-file fallback | — | `dist/AGENTS.md`, rebuilt and checked in CI |

## Pick agent-skills when

- you want the full catalog, including web performance, accessibility and browser work;
- you use personas, slash commands or hooks;
- you want native plugins on many hosts.

## Pick this pack when

- you want to read every skill in one sitting;
- you want artifacts in predictable places;
- you want a small core that installs as plain files into any agent.
