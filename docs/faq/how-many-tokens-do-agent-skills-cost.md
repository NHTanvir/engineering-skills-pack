# How many tokens do agent skills cost?

Most agents load only each skill's `name` and `description` up front, then read the full body when the skill is used. The fallback file `dist/AGENTS.md` is read in full.

This pack keeps both small, and checks it in CI using a simple estimate of characters divided by four:

- each skill body: 1,200 estimated tokens at most;
- the whole pack: under 12,000 estimated tokens.

Run `npm run validate` to see the current total. The estimate is a rough guide, not an exact tokenizer count; real counts differ by model.
