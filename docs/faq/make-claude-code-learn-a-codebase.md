# How do I make Claude Code learn a codebase before changing it?

Ask it to run the `codebase-recon` skill first:

```text
run codebase-recon, then spec-first for <your feature>
```

`codebase-recon` is read-only. It reads the manifests and the project's own instructions, finds entry points, runs the test suite once to record a baseline, lists conventions with a file that shows each one, and traces the one flow closest to your task. It writes the result to `docs/notes/recon-<YYYY-MM-DD>.md`.

Later skills read that file instead of exploring again, so the cost is paid once per repository, not once per task.

See [the skill](../../skills/codebase-recon/SKILL.md) and [the template it fills](../../templates/recon.md).
