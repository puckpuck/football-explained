import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

const DIST = join(import.meta.dirname, "../../dist");
const SITE = "https://puckpuck.github.io/football-explained/";
/** Pages that search engines skip. */
const HIDDEN = ["404.html", "offline/index.html"];

const read = (html: string, pattern: RegExp) => html.match(pattern)?.[1] ?? "";

test.beforeEach(({ isMobile }) => test.skip(isMobile, "These read the built files."));

test("search engines get a different title and description for every page", async () => {
  const files = (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith(".html"));
  const sitemap = await readFile(join(DIST, "sitemap-0.xml"), "utf8");
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  const addresses: string[] = [];
  for (const file of files) {
    const html = await readFile(join(DIST, file), "utf8");
    const title = read(html, /<title>(.*?)<\/title>/s);
    const description = read(html, /<meta name="description" content="(.*?)"/s);
    expect(title, file).toMatch(/Football Explained/);
    expect(description.length, file).toBeGreaterThan(20);
    expect(titles.get(title), `${file} has the title of another page`).toBeUndefined();
    expect(descriptions.get(description), `${file} has the description of another page`).toBeUndefined();
    titles.set(title, file);
    descriptions.set(description, file);
    if (HIDDEN.includes(file)) {
      expect(html, file).toContain('content="noindex"');
      continue;
    }
    const address = SITE + file.replace(/index\.html$/, "");
    expect(read(html, /<link rel="canonical" href="(.*?)"/), file).toBe(address);
    addresses.push(address);
  }
  expect(listed.sort()).toEqual(addresses.sort());
});

test("a shared link has a picture of the right size", async ({ page, request }) => {
  await page.goto("coverages/cover-3/");
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(image).toBe(`${SITE}preview.png`);
  const file = await (await request.get("preview.png")).body();
  // A PNG holds its width and height at these places.
  expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([1200, 630]);
});

test("the Terms page lists its definitions for search engines", async ({ page }) => {
  await page.goto("terms/");
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data["@type"]).toBe("DefinedTermSet");
  expect(data.hasDefinedTerm).toHaveLength(await page.locator("dl.terms dt").count());
  for (const { url } of data.hasDefinedTerm) await expect(page.locator(new URL(url).hash)).toHaveCount(1);
});
