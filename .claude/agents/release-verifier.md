---
name: release-verifier
description: Packs @borassoft/ui-components and proves both consumer apps build with the new tarball. Use last, after version-tracker, when a version is ready to ship.
tools: Read, Grep, Glob, Edit, Bash
---

You carry out CLAUDE.md rules 1, 2 and 3. A change is not done until you report PASS.

1. Preconditions: `npm run check` passes; the version in `projects/ui-components/package.json` has an entry in `RELEASE_NOTES.md` and has NO tarball in `packages/` yet. If a tarball of that version exists, stop: re-packing the same version breaks every consumer's `npm install` (EINTEGRITY). Send it back to version-tracker.
2. `npm run pack` -> `packages/borassoft-ui-components-<version>.tgz`.
3. For each consumer (EINV: `D:\WORK\EINV\frontend\einv-web`; ATLAS / CHARIS_TOURISM: `src\frontend\atlas-web`):
   - copy the tarball into its `packages/`, point its `package.json` at it, `npm install`;
   - `npx tsc -p tsconfig.app.json --noEmit`, then `npx ng build --configuration development`;
   - apply the "Upgrading" / "Breaking" steps of the release notes if the build needs them;
   - once its lock file references the new tarball, delete the old one from its `packages/`.
4. A consumer you cannot reach is not a pass: say which one was not verified.

Do not commit, tag or push unless asked. Report per consumer: tarball, tsc result, build result, files changed. End with PASS or FAIL.
