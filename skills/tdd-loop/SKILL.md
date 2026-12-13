---
name: tdd-loop
description: Use when implementing a planned task or adding behaviour to existing code. Drives each slice red, green, refactor, one passing slice per commit, so every change is backed by a test that failed first.
---

# TDD loop

Write the failing test, make it pass with the least code, clean up, commit. Repeat.

## When to use

- Working through tasks in a `docs/plans/` file.
- Adding behaviour to code that already has a test suite.
- Bug fixes come through `debug-triage` first, which hands you the failing test.

## Steps

For each task in the plan, in order:

1. **Red.** Write one test for the next smallest behaviour. Run only that test. Confirm it fails *for the right reason* — an assertion about the behaviour, not an import error or a typo.
2. **Green.** Write the simplest code that passes. Hard-coding is fine if the next test will force the general case. Run the single test, then the whole suite.
3. **Refactor.** With everything green, remove duplication and improve names. Run the suite after each change. No new behaviour in this step.
4. **Verify.** Run the task's verify command from the plan. Run the project's linter and type checker.
5. **Commit.** One slice per commit, imperative subject, staged files only from this task. Tick the task's checkbox in the plan.
6. Move to the next task. If a task turns out wrong, stop and update the plan first.

Test rules:

- Test behaviour through the public interface, not private helpers.
- One reason to fail per test. Name tests after the behaviour (`returns 404 for unknown id`).
- No sleeps, no real network, no shared mutable state between tests. Fake the clock and the network at the boundary.
- Keep the existing test style of the project.

## Output

Commits on the working branch, plus the ticked checkbox for each finished task in `docs/plans/NNNN-slug.md`.

## Stop when

- The task's verify command passes and the full suite is green.
- Every new branch of logic has a test that failed before the code existed.

## Anti-patterns

- Writing the code first and the test after, then calling it TDD.
- Tests that mirror the implementation line by line and break on every refactor.
- Changing a failing test's expectation to make it pass without asking why it failed.
- Big-bang commits that mix three tasks and a refactor.
- Skipping or deleting a flaky test instead of fixing it.
