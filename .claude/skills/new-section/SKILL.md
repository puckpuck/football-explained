---
name: new-section
description: Take one topic from idea to pull request with the researcher, builder, and reviewer agents. Use when asked to build or start a section, such as "build the positions section".
---

# Build a new section

You coordinate. The agents do the work, and the owner approves twice.

1. **Research.** Create a branch. Run `football-researcher` on the topic.
2. **Outline.** From the research, propose the pages, the main interaction, and one example item. Show the
   owner the outline and the open questions. Wait for approval.
3. **Build.** Run `section-builder` with the approved outline and the path of the research file.
4. **Review.** Run `section-reviewer`. Give it the topic and branch, but not your own opinion of the work.
5. **Fix.** Send confirmed problems back to the builder. Run the reviewer again if facts or diagrams changed.
   After two rounds, take what remains to the owner.
6. **Pull request.** Run `pnpm verify`, commit, push the branch, and open a pull request with screenshots
   described in one line each. Do not merge. The owner merges, which publishes the site.

Research for the next topic can run while the owner reviews the current one. Build one section at a time,
because sections share the field diagram.
