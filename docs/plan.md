# Plan

## Done

The layout in `architecture.md`, the phone experience, and all eight learning topics. `packages/content/src/topics.ts`
lists the topics in menu order, which is the order to learn in. Each page links to the next one.

These also exist:

- A Terms page. The first use of a term on a page opens its definition.
- A Learn page, which is the phone's way to all eight topics. The other phone tabs are Home, Formations, Penalties,
  and Terms, because people look those up during a game.
- One page with the stats and sources behind Formations.
- A title, description, and sitemap entry for each page, and a picture for shared links.

## Before the first release

- Try the site on a real iPhone and a real Android phone, and with a screen reader. Automated tests don't replace this.
- Ask two or three new fans to use it, and watch where they get lost.
- Set the repo variable `SITE_LIVE` to `true`. The owner does this.

## Follow-up work

- **More runs from modern lineups.** Inside and outside zone use three receivers against a nickel defense. The other
  eight runs still use a 4-3 defense, and five use a fullback. Redraw the ones that teams mostly run from three-receiver
  lineups today, and check each one against a source first.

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
