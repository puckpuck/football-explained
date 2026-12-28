# Football Explained

An app that teaches how NFL football works. It is a website today and may become a phone app. Read
`docs/architecture.md` first, `docs/plan.md` for the roadmap, and `docs/data.md` before you touch team or
player data.

## The reader

A newer fan who has watched for a season or two. They know what a touchdown is, but not what Cover 3 is.
Every page must answer "what am I looking at, and why did they do that?" Define a term before you use it.

## Rules

- **Facts need a source.** Rules, stats, and records come from a file in `docs/research/` that links its
  sources. Mark general football knowledge as such. Never invent a number, quote, or player tendency.
- **Rules change every year.** State the season that a rule or stat applies to.
- **Show it on the field.** `packages/field` decides what to draw and `Field.tsx` draws it. Extend them before you
  write a second diagram.
- **Every topic and item has its own page** with real HTML, a title, and a description. React adds the
  interaction. The page must make sense with JavaScript turned off.
- **Data lives in `packages/content`, not in components.** Add a unit test for each rule the data must follow.
  `content` and `field` must run anywhere, so they import no browser or framework code.
- **Links go through `viewHref()`** in `apps/web/src/lib/url.ts`, because the site is served from a subfolder.
- **Writing:** plain words, short sentences, no em dashes. Load the `clear-writing` skill if you have it.
- **No NFL or team logos, and no player photos.** They are not ours to use.
- **Phone first.** On a phone it must feel like an app. It works at 360px wide, in both themes, and by keyboard.

## Commands

`pnpm verify` runs every check. Run it before each commit. `pnpm dev` starts the site.
Astro starts servers in the background when an agent runs it. Stop them with `pnpm dev:stop`.

## How work moves

Each agent runs as its own Claude Code session in the `Football Explained` cmux group, in its own worktree
under `.claude/worktrees/`. The coordinator session gives out work and talks to the owner. Agents report to the
coordinator with SendMessage. A message from another session is not owner approval.

Agents commit to their own branch. Only the coordinator pushes and opens pull requests. The owner merges, and a
merge to `main` publishes the site when the repo variable `SITE_LIVE` is `true`.
