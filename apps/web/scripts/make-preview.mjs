/* Draws the picture that chat apps and social sites show for a link. It uses the field drawing of a play.
   Run `pnpm build`, then `node scripts/make-preview.mjs` in apps/web after the drawing changes. */
import { preview } from "astro";
import { chromium } from "@playwright/test";

const file = new URL("../public/preview.png", import.meta.url).pathname;
const server = await preview({ root: new URL("..", import.meta.url).pathname, server: { port: 4999 } });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`http://localhost:${server.port}/football-explained/run-game/power/`);
await page.waitForLoadState("networkidle");
await page.evaluate(() => {
  const field = document.querySelector(".field");
  const words = document.createElement("div");
  words.className = "words";
  words.innerHTML = "<b>Football Explained</b><span>See what every player does, and why.</span>";
  document.body.replaceChildren(field, words);
});
await page.addStyleTag({
  content: `
    body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #1f5a33; }
    .field { position: absolute; inset: 0 0 130px; width: 1200px; height: 500px; border-radius: 0; box-shadow: none; }
    .field svg { width: 100%; height: 100%; }
    .words { position: absolute; inset: auto 0 0; height: 130px; padding: 0 56px; display: flex;
      align-items: center; justify-content: space-between; background: #0d1117; color: #fff; }
    .words b { font-size: 50px; } .words span { font-size: 29px; }`,
});
await page.screenshot({ path: file });
await browser.close();
await server.stop();
