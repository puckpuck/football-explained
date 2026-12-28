# Football Explained

A free, interactive guide to how NFL football works, for people who know the basics and want to understand
what they're watching. It is a static site built with Astro and React.

```sh
pnpm install
pnpm --filter @football/web exec playwright install chromium
pnpm dev      # local site
pnpm verify   # format, types, unit tests, build, and browser tests
```

The football content is in `packages/content`, the diagrams are in `packages/field`, and the site is in
`apps/web`. See [the architecture](docs/architecture.md) for how they fit together.

See [the plan](docs/plan.md) for what comes next and [the data notes](docs/data.md) for team and player data.

This project is not affiliated with or endorsed by the NFL or its teams.
