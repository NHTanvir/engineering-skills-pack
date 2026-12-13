---
name: code-review
description: Use when reviewing a diff, branch or pull request before merge. Ranks each finding by impact and likelihood on a 3x3 matrix, and only high-impact likely findings block the merge.
---

# Code review

Review for correctness first. Rank every finding so the author knows what must change and what can wait.

## When to use

- Reviewing your own diff before opening a pull request.
- Reviewing someone else's branch or pull request.
- Security-specific checks live in `security-pass`; size and clarity cleanups live in `simplify`.

## Steps

1. **Read the intent.** The linked spec, plan or PR description. Review against what the change claims to do.
2. **Read the whole diff,** then the full functions around each hunk. Bugs hide in the unchanged lines next to the changed ones.
3. **Run it.** Check out the branch, run the tests and the verify commands from the plan.
4. **Look for, in order:** wrong behaviour against the spec; unhandled errors and edge cases (empty, null, huge, concurrent, unicode); broken callers of changed signatures; data loss or migration risk; missing or weak tests; then readability.
5. **Rate each finding** on two axes:
   - **Impact** — High: data loss, security hole, outage, wrong result for users. Medium: degraded behaviour, confusing error, maintainability cost. Low: style, naming, nit.
   - **Likelihood** — Likely: happens on a normal path or common input. Possible: needs an unusual but real input or timing. Unlikely: needs a contrived setup.
6. **Apply the blocking rule:**

   | Impact \ Likelihood | Likely | Possible | Unlikely |
   | --- | --- | --- | --- |
   | High | **Block** | Fix before release | Follow-up issue |
   | Medium | Fix before release | Follow-up issue | Optional |
   | Low | Optional | Optional | Skip |

7. Write each finding as: `file:line` — what is wrong — a concrete input or path that triggers it — the suggested fix. A finding without a trigger path is rated Unlikely.

## Output

`docs/reviews/<branch-or-pr>.md` with findings grouped by matrix cell, blocking ones first, and a verdict: `Approve`, `Approve with follow-ups` or `Changes required`.

## Stop when

- Every changed hunk has been read in context.
- Every finding has impact, likelihood and a trigger path.
- The verdict follows from the matrix, not from the number of findings.

## Anti-patterns

- Blocking a merge on a High/Unlikely finding with no realistic trigger.
- Twenty style nits burying one real bug.
- Reviewing only the diff view without running the code.
- Rewriting the author's design in review comments instead of stating the problem.
