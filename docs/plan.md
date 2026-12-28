# Plan

## Foundation, before the next section

Move to the layout in `architecture.md`, and make the site feel like an app on a phone. Nothing a reader can
do today may be lost.

## Learning topics

`packages/content/src/topics.ts` holds the list in menu order, which is the order to
learn in: it starts with How the game works. The build order is different, because each section reuses code from the
one before:

1. **Positions.** Turns the short popup notes into full pages. Teams and players link to them.
2. **How the game works.** Field, downs, and scoring.
3. **Routes and passing concepts.** Adds animated routes to the field diagram.
4. **Coverages and blitzes.** Builds on the coverage diagrams in Formations.
5. **The run game.**
6. **Penalties.** Searchable by name and by referee signal.
7. **Clock and game management.** Includes a "go for it, kick, or punt" example.

## Teams and players

Goal: search for a player or team and see how they play, on the same diagrams.

1. **Data job.** A scheduled GitHub Action downloads open data, reduces it to small JSON files, and rebuilds
   the site. See `data.md`.
2. **Team pages.** Pass rate, personnel groups, formations, coverages, and blitz rate, each compared with the
   league average and linked to the topic that explains it.
3. **Player pages.** Position, team, key stats, and the looks he plays in most, drawn on the field.
4. **Search.** One box that finds players, teams, terms, and topics. It runs in the browser and understands
   common question shapes, such as "What does Kerby Joseph play?" It needs no server and costs nothing.
5. **Open questions in plain language (later).** See "AI later" in `architecture.md`.

## Decisions

| Decision | Choice                                                      | Reason                                                                        |
| -------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Hosting  | GitHub Pages                                                | Free, no extra account, and deploys from the repo                             |
| Stack    | Astro with React components                                 | Real HTML per topic for search engines, React for interaction                 |
| Data     | Built ahead of time as static files                         | No database or server to run                                                  |
| Phones   | Installable website first, Expo app later                   | One codebase now, with shared content and drawing code ready for a native app |
| Agents   | Researcher, builder, reviewer, each in its own cmux session | Tests and deployment are scripts, not agents                                  |
