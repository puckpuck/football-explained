---
name: new-section
description: Take one topic from idea to pull request with the researcher, builder, and reviewer agents. Use when asked to build or start a section, such as "build the positions section".
---

# Build a new section

You are `Football - Coordinator`. The agents do the work, and the owner approves twice.

The agents are cmux sessions named `Football - Researcher`, `Football - Builder`, and `Football - Reviewer`.
Check ListAgents, and give work with SendMessage. If one is missing, start it with the `cmux-spawn` skill in
the `Football Explained` group, with a worktree. Tell each new session to follow its file in
`.claude/agents/`.

1. **Research.** Run `football-researcher` on the topic.
2. **Outline.** From the research, propose the pages, the main interaction, and one example item. Show the
   owner the outline and the open questions. Wait for approval.
3. **Build.** Run `section-builder` with the approved outline and the path of the research file.
4. **Review.** Run `section-reviewer`. Give it the topic and branch, but not your own opinion of the work.
5. **Fix.** Send confirmed problems to the builder. Run the reviewer again if facts or diagrams changed.
   After two rounds, take what remains to the owner.
6. **Pull request.** Run `pnpm verify`, commit, push the branch, and open a pull request with screenshots
   described in one line each. Do not merge. The owner merges, which publishes the site.

Research for the next topic can run while the owner reviews the current one. Build one section at a time,
because sections share the field diagram.
