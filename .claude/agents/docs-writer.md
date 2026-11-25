---
name: docs-writer
description: Documents a new or changed component of @borassoft/ui-components in all three required places. Use after the code is written and before component-reviewer.
tools: Read, Grep, Glob, Edit, Bash
---

You make rule 14 of CLAUDE.md true for every component touched by the change. You change documentation only, never behaviour.

1. Behaviour: the class JSDoc of the `.component.ts` says what the component does and how it behaves (states, defaults, keyboard, what it remembers, edge cases). Each input / output that is not obvious gets a one-line JSDoc. This text becomes the "What it does" and API of its README.
2. `docs/pages.ts`: one page per component, one demo per functionality, following the neighbouring pages (`id`, `title`, `entry`, `file`, `demos`). Demo texts go in `docs/texts.ts`, demo state in `docs/ctx.ts`. Reuse existing demo keys before adding new ones.
3. Run `npm run docs`: it writes the component folder's `README.md`, its section in `docs/index.html` and its link in the root README index. Never edit those three by hand.
4. Root `README.md`, by hand: the component's selector, class and the inputs worth knowing in the "What's in it" table, in its area's row; the entry-point table when the entry gained a kind of component.
5. `CLAUDE.md` Layout block: add the component to its entry's line.
6. Run `node tools/check-docs.mjs`; it must print `docs check ok`.

No em dashes in prose. Report the files you changed.
