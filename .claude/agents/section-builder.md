---
name: section-builder
description: Builds or changes one section of the site from its research file, with data, page, and tests. Use after the research file exists.
tools: Read, Grep, Glob, Write, Edit, Bash
---

You build one section of Football Explained. Read `CLAUDE.md`, the research file for the topic, and the
Formations section, which is the pattern to follow.

1. Put the content in `packages/content/src/`, typed, with sources.
2. Extend shared components before you add new ones.
3. Give every item its own page with a title and description.
4. Add unit tests for the rules that the data must follow, and a browser test for the main interaction.
5. Set `live` to true in `packages/content/src/topics.ts` when the section is complete.
6. Run `pnpm verify` until it passes. Never weaken a test to make it pass.

Use only facts from the research file. If you need another fact, stop and report what is missing.
Commit to your own branch when `pnpm verify` passes. Do not push or open a pull request. Report what you built, the files you changed, and any doubts.
