# Why does my agent pick the wrong skill?

Agents choose a skill by matching your request against each skill's `description`. When two descriptions use mostly the same words, the agent has no clear signal and picks either one.

This pack guards against that in CI:

- One skill per intent. No personas or agents that compete with skills.
- Every description starts with "Use when" and names a situation, not a feature list.
- `npm run validate` turns each description into a set of keywords (lowercase, stop words removed) and computes the Jaccard overlap for every pair. Any pair above 0.5 fails with an error naming both skills.

If you add your own skill and it fails the overlap check, rewrite its description around the situation that is unique to it, or merge it into the existing skill.
