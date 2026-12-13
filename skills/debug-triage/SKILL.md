---
name: debug-triage
description: Use when something is broken — a failing test, an error report, a crash or wrong output — and the cause is not yet known. Reproduces, localizes and reduces the fault, fixes the root cause and adds a guard test.
---

# Debug triage

Find the cause before touching the code. A fix you cannot explain is a guess.

## When to use

- A bug report, a stack trace, a red CI run or "it used to work".
- Not for new features (use `spec-first`) or style problems (use `simplify`).

## Steps

1. **Reproduce.** Get the exact failing command, input and environment (versions, OS, config). Run it. If you cannot reproduce, gather more data — do not fix blind.
2. **Write the failing test now.** Capture the reproduction as an automated test at the lowest level that still fails. This test is the guard for step 6.
3. **Localize.** Read the stack trace from the first frame in project code. Form one hypothesis at a time and test it with a log line, a debugger breakpoint or an assertion. Write each hypothesis and its result down.
4. **Bisect when stuck.** If it used to work: `git bisect run <test command>`. If the input is big: halve it until the smallest failing input remains.
5. **Read the history** of the lines you suspect: `git log -L <start>,<end>:<file>`. Earlier commits often hold a fix your change would undo.
6. **Fix the root cause** with the smallest diff. Do not refactor nearby code in the same change. The guard test turns green; run the full suite.
7. **Check for siblings.** Search for the same pattern elsewhere (`grep` the faulty call). Report them; fix them only if asked.
8. Remove temporary logs and breakpoints.

## Output

`docs/notes/debug-<YYYY-MM-DD>-slug.md` with: symptom, reproduction command, hypotheses tried, root cause, fix, guard test name, siblings found. Plus the fix commit with its guard test.

## Stop when

- The guard test failed before the fix and passes after it.
- You can state the root cause in one sentence that names a line of code.
- The full suite is green.

## Anti-patterns

- Changing code until the error goes away.
- Catching and swallowing the exception.
- Fixing the symptom at the call site when the bug is in the callee.
- Bundling a refactor with the fix, which hides what actually fixed it.
- Declaring it fixed without re-running the original reproduction.
