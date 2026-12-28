# Architecture

## Goal

Teach football with curated content now. Leave clean places to add search, AI answers, live team and player
data, and phone apps later, without a rewrite.

## The main idea

**Content is data. Every screen is a view of that data, and every view has an address that code can build.**

A page, a search result, an AI answer, and a phone app all do the same thing: choose a view and show it.

## Layout

```
packages/
  content/    Typed content, schemas, and football rules. Plain TypeScript. No React, no DOM, no Astro.
  field/      Turns a formation into a list of shapes to draw. Plain TypeScript. No React, no DOM.
apps/
  web/        Astro and React site. Draws the shapes with SVG. Installable on a phone.
  api/        Later. Small server for AI requests and changing data.
  mobile/     Later. Expo (React Native). Draws the same shapes with react-native-svg.
```

`content` and `field` must run anywhere: browser, server, and React Native. Tests enforce that they
import no browser or framework code.

## Views

`packages/content` defines a `View` type, for example:

```ts
type View =
  | { kind: "topic"; id: string }
  | { kind: "formation"; id: string; opponentId?: string; highlight?: string[] }
  | { kind: "position"; id: string };
```

`viewToPath` turns a `View` into a URL, and `pathToView` reads it back. `pathToView` needs all the content, so a
page that reads its own address in the browser uses `splitPath`. Content ids are permanent, because links,
search, and AI answers depend on them. Add a kind when a section needs it, not before.

## Pages stay small

A page loads only the content that it shows:

- Text that never changes is plain HTML from the build. Home, Learn, Terms, Routes, and each penalty page load no React.
- An interactive component gets its data from the page as props. `apps/web/src/lib/playProps.ts` prepares it in the
  build. The component must not import a function that needs all the content, such as `nextStep`.
- A browser test limits the script size of each section. The largest part of what is left is React itself.

## Colors on the field

Paths of the offense are yellow, paths of the defense are white, and pass rushers are orange. A ring marks the player
to watch. `PATH_COLOR` and `pathNote` in `packages/field/src/scene.ts` hold this rule and the words for the captions.

## Tests

Unit tests check the content rules and the movement of each play. Browser tests run in Chromium at computer and phone
sizes. Tests with the tag `@safari` also run in WebKit, the engine of Safari. Give the tag to a test when it covers
touch, layout, or a new section.

## Content files

The web build also writes the content as JSON under `content/v1/`. The site itself does not need it. It gives
the future API and phone apps the same content the site shows. A breaking change to its shape gets a new
version folder.

## Phone first

- Design each screen at 390px, then widen it.
- On a phone: a bottom tab bar with five tabs, a sticky title, sheets that slide up in place of popups, 44px targets, and
  swipe between formations. No hover-only actions.
- Respect safe areas, and keep the page from zooming when a field gets focus.
- Installable, with an icon. Pages already visited open without a connection.
- On a computer the explorer still fills one screen.

## AI later

Not part of the current work. These rules keep it possible and cheap:

1. **Search first, AI second.** Names, terms, and common questions resolve in the browser at no cost. Only
   what search can't answer goes to a model.
2. **The model picks from our content.** It gets a few lookup tools and returns a `View` plus a short
   explanation. It does not write football facts from memory.
3. **Small context.** Send the question and the few matching records, never the whole library.
4. **Small model by default.** Use a larger one only where tests show the small one fails.
5. **Limits from day one.** Cache repeated questions, limit requests per visitor, and set a monthly budget.
6. **The key stays on the server.** GitHub Pages can't do that, so this step adds `apps/api` on a host that
   runs server code. The site can stay where it is.

Do not add accounts, a database, or a server before a feature needs one.
