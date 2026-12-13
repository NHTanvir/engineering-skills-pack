# Where should an AI agent save specs and plans?

In fixed paths, so you and the next agent session can find them. This pack uses:

| Artifact | Path | Skill |
| --- | --- | --- |
| Recon notes | `docs/notes/recon-<YYYY-MM-DD>.md` | `codebase-recon` |
| Spec | `docs/specs/NNNN-slug.md` | `spec-first` |
| Plan | `docs/plans/NNNN-slug.md` | `task-plan` |
| Decision record | `docs/adr/NNNN-slug.md` | `adr-write` |
| Debug notes | `docs/notes/debug-<YYYY-MM-DD>-slug.md` | `debug-triage` |
| Review | `docs/reviews/<branch-or-pr>.md` | `code-review` |
| Security review | `docs/reviews/security-<YYYY-MM-DD>.md` | `security-pass` |
| Release check | `docs/releases/<version-or-branch>.md` | `ship-check` |

A spec and its plan share the same `NNNN-slug`, so `docs/specs/0007-rate-limit.md` pairs with `docs/plans/0007-rate-limit.md`.

Every skill has an `## Output` section that names its path, and `npm run validate` fails a skill that does not.
