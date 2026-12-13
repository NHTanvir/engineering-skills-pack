---
name: spec-first
description: Use when a feature or behaviour change is requested and nothing is written down yet. Turns the request into a short spec with goal, non-goals and testable acceptance criteria, and gets it agreed before any code.
---

# Spec first

Write down what "done" means before deciding how to build it.

## When to use

- A new feature, a behaviour change or a public API change.
- The request is one or two sentences and leaves real choices open.
- Skip it for a typo, a one-line fix or a pure refactor — go straight to `task-plan` or `tdd-loop`.

## Steps

1. **Read context first.** If there is a recent `docs/notes/recon-*.md`, read it. If not and the code is unfamiliar, run `codebase-recon` first.
2. **Pick the number.** List `docs/specs/`, take the highest `NNNN` and add one (start at `0001`). Slug is 2–5 kebab-case words.
3. **Copy [the spec template](../../templates/spec.md)** and fill each section:
   - **Problem** — who hits it and what happens today, in two to four sentences.
   - **Goal** — one sentence a user would recognise.
   - **Non-goals** — at least two things this change will not do. This is where scope creep dies.
   - **Acceptance criteria** — numbered, each checkable by a test or a command. Use "Given / When / Then" when behaviour depends on state.
   - **Constraints** — compatibility, performance budget, security, supported versions.
   - **Open questions** — anything you would otherwise guess.
4. **Ask, do not assume.** Put every open question to the user in one message. Record each answer in the spec.
5. **Mark status** `Draft` until the user agrees, then `Agreed` with the date.

## Output

`docs/specs/NNNN-slug.md`, from the spec template, with status `Agreed`. `task-plan` builds from this file.

## Stop when

- Every acceptance criterion can fail. "Works well" cannot fail; "returns 404 for an unknown id" can.
- Open questions are empty or explicitly deferred by the user.
- The user has said the spec is right.

## Anti-patterns

- Writing implementation detail (class names, file lists) into the spec. That belongs in the plan.
- Acceptance criteria that restate the goal.
- Starting code while the spec is `Draft`.
- A spec longer than the change. If it passes one page, split the feature.
