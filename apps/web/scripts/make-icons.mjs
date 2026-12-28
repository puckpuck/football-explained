/* Draws the app icons from the favicon. Run `node scripts/make-icons.mjs` in apps/web after you change it. */
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const file = (path) => new URL(`../public/${path}`, import.meta.url).pathname;
const ball = await readFile(file("favicon.svg"), "utf8");
const browser = await chromium.launch();

/** `scale` is the size of the ball. Android can crop a maskable icon to its inner 80%. */
async function draw(name, size, { scale, radius = 0 }) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>
    body { margin: 0; background: transparent }
    div { height: 100vh; display: grid; place-items: center; background: #2f7a46; border-radius: ${radius}% }
    svg { width: ${scale}%; height: ${scale}% }
  </style><div>${ball}</div>`);
  await page.screenshot({ path: file(`icons/${name}.png`), omitBackground: true });
  await page.close();
}

await draw("icon-192", 192, { scale: 78, radius: 22 });
await draw("icon-512", 512, { scale: 78, radius: 22 });
await draw("maskable-512", 512, { scale: 62 });
await draw("apple-touch-icon", 180, { scale: 74 });
await browser.close();
