# Agent instructions

The rules of this repository are in [CLAUDE.md](CLAUDE.md). Every agent and every person working here follows them, whatever tool they use. Read it in full before changing anything.

- Rule 11 names two Claude skills, `/ponytail` and `/graphify`. Without them, do what they stand for by hand: design the smallest thing that covers every consumer, and search the library for what already exists (entry points, theme selectors, tokens, i18n keys) before adding anything.
- The role prompts in `.claude/agents/` (`reuse-scout`, `docs-writer`, `component-reviewer`, `version-tracker`, `release-verifier`, used in that order) are plain Markdown: a tool without subagents follows them as checklists.
- `npm run check` must pass before a change is done.
