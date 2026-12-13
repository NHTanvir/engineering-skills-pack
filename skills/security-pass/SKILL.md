---
name: security-pass
description: Use when a change handles user input, authentication, secrets, file paths, shell commands, SQL or new dependencies. Checks for leaked secrets, missing validation, injection and vulnerable packages before merge.
---

# Security pass

A focused check of the attack surface a change adds. Not a full audit.

## When to use

- The diff touches request handling, auth, permissions, uploads, file paths, shell or SQL.
- A dependency is added or upgraded.
- Before `ship-check` on any release that exposes a new endpoint or input.

## Steps

1. **Secrets.** Scan the diff and new files for keys, tokens, passwords and private URLs (`git diff main... | grep -nEi "(api[_-]?key|secret|token|passw|BEGIN [A-Z ]*PRIVATE KEY)"`). Check `.env` files are ignored. A committed secret must be rotated, not just deleted.
2. **Map the inputs.** List every new place untrusted data enters: request params, headers, cookies, files, env, CLI args, webhook bodies, data read back from the database.
3. **For each input check:**
   - validated for type, length and allowed values at the boundary;
   - **SQL** uses parameters or the ORM, never string building;
   - **shell** uses argument arrays, never a concatenated command string;
   - **paths** are resolved and checked to stay inside the allowed directory;
   - **HTML output** is escaped by the template engine, raw output justified;
   - **URLs fetched by the server** are restricted to allowed hosts.
4. **Auth.** Every new route checks who the caller is *and* whether they may act on this specific record. Look for missing ownership checks.
5. **Errors and logs.** No stack traces or internal ids to users; no secrets or personal data in logs.
6. **Dependencies.** Run the ecosystem audit (`npm audit --omit=dev`, `pip-audit`, `cargo audit`, `composer audit`). For each new package note maintainer activity and install scripts.
7. Rate findings with the `code-review` matrix.

## Output

`docs/reviews/security-<YYYY-MM-DD>.md`: inputs mapped, findings with impact and likelihood, audit command output summary, and what was not checked.

## Stop when

- Every new input has a validation and encoding answer.
- The audit ran and every High finding is fixed or explicitly accepted by the user.

## Anti-patterns

- Hand-written sanitizers when the framework provides escaping.
- Blocklists of bad characters instead of allowlists of good values.
- Checking authentication but not authorization.
- Claiming "secure" — report what was checked and what was not.
