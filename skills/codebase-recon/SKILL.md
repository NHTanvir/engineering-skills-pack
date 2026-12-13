---
name: codebase-recon
description: Use when starting work in an unfamiliar repository, or before writing a spec for code you have not read yet. Maps entry points, runs the existing tests and records conventions so later changes fit the project.
---

# Codebase recon

Learn the repository before you change it. Recon is read-only: no edits to source files.

## When to use

- First task in a repository you have not worked in.
- Before `spec-first` when the change touches code you have not read.
- When a previous change broke a convention you did not know about.

## Steps

1. **Identify the stack.** Read the manifest files (`package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `composer.json`, `Gemfile`). Note language versions, frameworks and the package manager in use (check the lockfile).
2. **Read the project's own instructions.** `README`, `CONTRIBUTING`, `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, `docs/`. These win over your defaults.
3. **Find the entry points.** CLI `bin` entries, `main`/`exports`, server start files, route tables, framework config. Write each as `path:line — what starts here`.
4. **Run the test suite once** with the documented command. Record the exact command, pass/fail counts and how long it took. If it fails before you touch anything, write that down — it is the baseline, not your bug.
5. **Run the linters and type checker** the CI config runs (`.github/workflows/`, `Makefile`, `scripts`). Copy the commands, do not invent new ones.
6. **List conventions with evidence.** Naming, file layout, error handling, logging, test style, commit message style (`git log --oneline -20`). Each item cites one file that shows it.
7. **Trace one real flow end to end** that is closest to the upcoming task: request or command in, data out. List the files in order.
8. **Note the risks.** Generated files, vendored code, migrations, anything with "do not edit", areas without tests.
9. Copy [the recon template](../../templates/recon.md) and fill it in. Keep it under one screen per section.

## Output

`docs/notes/recon-<YYYY-MM-DD>.md`, filled from the recon template. Later skills (`spec-first`, `task-plan`) read it instead of re-exploring.

## Stop when

- You can name the file where the upcoming change will start.
- You know the exact commands for test, lint and build, and their baseline result.
- Every convention listed cites a real file.

## Anti-patterns

- Editing code "while you are in there". Recon changes nothing but the notes file.
- Reading every file. Follow the entry points and the one flow that matters.
- Guessing commands (`npm test` when the project uses `pnpm vitest`). Read the CI config.
- Writing conventions from habit instead of from what the code shows.
