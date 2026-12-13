# `git@github.com: Permission denied (publickey)` when installing a Claude Code plugin

This happens when the marketplace is cloned over SSH and your machine has no SSH key registered with GitHub. Add the marketplace with the full HTTPS URL instead:

```text
/plugin marketplace add https://github.com/NHTanvir/engineering-skills-pack.git
/plugin install engineering-skills-pack@engineering-skills-pack
```

If you would rather not use the plugin system at all, either:

- run `npx skills add NHTanvir/engineering-skills-pack`, or
- copy `dist/AGENTS.md` into your repository root.
