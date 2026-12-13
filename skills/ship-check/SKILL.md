---
name: ship-check
description: Use when a branch is ready to merge or a version is about to be released or deployed. Runs a pre-release checklist and writes the rollback steps before anything goes out.
---

# Ship check

Confirm it is ready, then make sure you can undo it.

## When to use

- Before merging a feature branch to the main branch.
- Before tagging a release, publishing a package or deploying.

## Steps

1. **Green build.** Full test suite, linter, type checker and build pass on a clean checkout (`git status` clean, fresh install from the lockfile).
2. **Scope matches intent.** `git diff --stat <base>...` contains only files the plan expected. No debug code, no stray TODOs, no unrelated changes.
3. **Spec met.** Walk the spec's acceptance criteria one by one and note the test or command that proves each.
4. **Reviews done.** `code-review` verdict is not `Changes required`. `security-pass` ran if the change added inputs or dependencies.
5. **Versions and docs.** Version bumped where the project keeps it. Changelog entry written for users (what changed, not ticket numbers). README and docs match the new behaviour.
6. **Data and config.** Migrations run forward and back on a copy. New env vars and feature flags documented, with safe defaults.
7. **Rollback plan.** Write the exact steps: revert commit or previous version to redeploy, migration down command, flag to turn off, and who needs to know. Estimate whether rollback loses data.
8. **Post-release checks.** List what to watch for the first hour: error rate, a smoke-test command, a key user flow.
9. Stop and hand the go/no-go decision to the user. Do not tag, publish or deploy yourself unless they say so.

## Output

`docs/releases/<version-or-branch>.md` with the checklist results, rollback steps and post-release checks.

## Stop when

- Every checklist item is ticked or has a written reason.
- The rollback steps are concrete enough to run without you.

## Anti-patterns

- "Tests passed on my machine" with uncommitted changes.
- Rollback plan of "revert if broken" with no command.
- Shipping a migration that cannot run backwards without saying so.
- Tagging or publishing without the user's go-ahead.
