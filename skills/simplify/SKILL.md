---
name: simplify
description: Use when working code is correct but larger or harder to read than it needs to be, or before opening a pull request. Shrinks the diff and deletes dead code without changing behaviour.
---

# Simplify

Make the change smaller and clearer. Behaviour stays exactly the same.

## When to use

- After `tdd-loop` finishes a feature and the suite is green.
- A diff is bigger than the problem it solves.
- Not for fixing bugs — behaviour changes go through `debug-triage` or `tdd-loop`.

## Steps

1. **Confirm the safety net.** The full suite is green before you start. If the code you will touch has no tests, add characterization tests first or stop.
2. **Review the diff against the base branch** (`git diff --stat main...`). For each hunk ask: does the task need this line?
3. **Cut, in this order:**
   - unused imports, variables, parameters, functions and files (search for callers before deleting);
   - commented-out code and debug logging;
   - speculative options, flags and abstractions with one caller;
   - duplicated logic that already exists elsewhere in the codebase — call the existing helper;
   - unrelated formatting or renames that slipped into the diff — revert them.
4. **Prefer the project's existing patterns** over new ones, and the standard library over a new dependency.
5. **Comments:** keep only the ones that say *why* and cannot be said in code. One line each.
6. Run the full suite, linter and type checker after each cut. One kind of cut per commit so each is easy to revert.

## Output

Smaller commits on the branch, and a short entry in `docs/notes/simplify-<YYYY-MM-DD>.md`: lines removed, what was cut and why, test result before and after.

## Stop when

- Every remaining line in the diff is needed by the task.
- The suite result is identical before and after.
- Further cuts would hurt readability or change behaviour.

## Anti-patterns

- "Simplifying" by rewriting a module in your preferred style.
- Deleting code you think is unused without searching for dynamic callers, config references or public API users.
- Mixing a behaviour change into a cleanup commit.
- Clever one-liners that are shorter but harder to read.
