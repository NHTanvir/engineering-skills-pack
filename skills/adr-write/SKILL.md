---
name: adr-write
description: Use when a technical decision is made that will be hard to reverse — a new dependency, data store, protocol, architecture boundary or deliberate trade-off. Records context, options and consequences in an architecture decision record.
---

# ADR write

Write down why a decision was made, so the next person does not have to guess or undo it.

## When to use

- Adding a framework, database, queue or significant dependency.
- Choosing between two reasonable designs.
- Deliberately accepting a limitation (no Windows support, eventual consistency).
- Reversing an earlier ADR — write a new one that supersedes it.

## Steps

1. List `docs/adr/`, take the next `NNNN`. Slug names the decision ("use-sqlite-for-cache").
2. Copy [the ADR template](../../templates/adr.md).
3. **Context** — the forces at play: requirements, constraints, what hurts today. Facts, with links to the spec or issue.
4. **Options** — at least two real options, including "do nothing" when it is viable. For each: one line on how it works, pros, cons.
5. **Decision** — "We will …" in one or two sentences.
6. **Consequences** — what becomes easier, what becomes harder, what we must now watch, and the trigger that would make us revisit.
7. **Status** — `Proposed` until the user or team agrees, then `Accepted`. When replaced, mark it `Superseded by NNNN` and leave the body unchanged.
8. Link the ADR from the spec or plan that needed it.

## Output

`docs/adr/NNNN-slug.md` from the ADR template, with status and date.

## Stop when

- Someone who missed the discussion can tell why the other options lost.
- Consequences include at least one cost, not only benefits.

## Anti-patterns

- Writing the ADR after the fact to justify a choice nobody compared.
- Straw-man options nobody would pick.
- Editing an accepted ADR to change the decision. Supersede it instead.
- Recording small, easily reversed choices. Those belong in code review.
