---
name: task-plan
description: Use when an agreed spec or a clear multi-file change needs breaking down before implementation. Produces an ordered list of small tasks, each with the files it touches and one command that proves it is done.
---

# Task plan

Turn a spec into steps small enough that each one is obviously right or obviously wrong.

## When to use

- After `spec-first` produces an `Agreed` spec.
- Any change that touches more than two files or needs more than one commit.

## Steps

1. Read the spec and the latest recon notes. Read every file you plan to change — plans built on guessed code fail at step one.
2. Use the same `NNNN-slug` as the spec. Copy [the plan template](../../templates/plan.md).
3. **Write tasks in dependency order.** Each task has:
   - a one-line imperative title ("Add `parseRange` with unit tests"),
   - the files it creates or changes,
   - the acceptance criteria it covers (by number from the spec),
   - a **verify** command that passes only when the task is done (`npm test -- test/range.test.mjs`, `pytest -k range`, `curl -s localhost:3000/health`).
4. **Size check.** A task is one commit, roughly under 150 changed lines. Split anything bigger. A task with no verify command is not a task yet.
5. **Map coverage.** Every acceptance criterion appears in at least one task. List any that do not, and fix the plan.
6. **Risks and rollback.** Name the riskiest task and what you will do if it fails (feature flag, revert, migration down step).
7. Show the plan to the user before starting when it has more than five tasks or touches data.

## Output

`docs/plans/NNNN-slug.md` with a checkbox per task. `tdd-loop` ticks a box when that task's verify command passes.

## Stop when

- Every task has files, criteria and a verify command.
- Every acceptance criterion maps to a task.
- The first task can start without another question.

## Anti-patterns

- "Implement the feature" as one task.
- Verify commands that always pass (`echo done`, a test file that does not exist yet and is skipped).
- Ordering by layer (all models, then all routes) instead of by working vertical slice.
- Re-planning silently. If reality differs from the plan, edit the plan and say what changed.
