import { expect, test, type Page } from "@playwright/test";

test.beforeEach(({ isMobile }) => test.skip(!isMobile, "These are phone features."));

const open = async (page: Page, path: string) => {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
};

/** Playwright has no swipe, and only Chromium can send a real one, so this sends the events of a finger. */
async function swipe(page: Page, from: [number, number], to: [number, number]) {
  const middle = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
  await page.evaluate(
    ([from, middle, to]) => {
      const target = document.elementFromPoint(from[0], from[1])!;
      const send = (type: string, [clientX, clientY]: number[], down = true) => {
        const finger = [{ identifier: 1, target, clientX, clientY }];
        const event = new Event(type, { bubbles: true, cancelable: true });
        target.dispatchEvent(Object.assign(event, { touches: down ? finger : [], changedTouches: finger }));
      };
      send("touchstart", from);
      send("touchmove", middle);
      send("touchend", to, false);
    },
    [from, middle, to],
  );
}

test("the tab bar is the main navigation", { tag: "@safari" }, async ({ page }) => {
  await open(page, "");
  const bar = page.getByRole("navigation", { name: "Main" });
  await expect(bar.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "true");
  await expect(page.getByRole("navigation", { name: "Topics" })).toBeHidden();
  await bar.getByRole("link", { name: "Formations" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "11 personnel" })).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expect(bar).toBeInViewport({ ratio: 1 });
  await bar.getByRole("link", { name: "Terms" }).tap();
  await expect(page.getByRole("heading", { level: 1, name: "Terms" })).toBeVisible();
  await expect(bar.getByRole("link", { name: "Terms" })).toHaveAttribute("aria-current", "true");
  // Back returns to the same formation.
  await page.goBack();
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Next formation" }).tap();
  await page.evaluate(() => scrollTo(0, 500));
  // The current tab returns to the top.
  await bar.getByRole("link", { name: "Formations" }).tap();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("12 personnel");
});

test("every section is two taps from any page", { tag: "@safari" }, async ({ page }) => {
  await open(page, "formations/11-personnel/");
  const bar = page.getByRole("navigation", { name: "Main" });
  await bar.getByRole("link", { name: "Learn" }).tap();
  await expect(page.locator(".learn a")).toHaveCount(8);
  await page.locator(".learn").getByRole("link", { name: "Coverages" }).tap();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Coverages and blitzes");
  await expect(bar.getByRole("link", { name: "Learn" })).toHaveAttribute("aria-current", "true");
  // One tap is enough on a page that is scrolled down.
  await page.evaluate(() => scrollTo(0, 300));
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(40);
  await bar.getByRole("link", { name: "Learn" }).tap();
  await expect(page.getByRole("heading", { level: 1, name: "Learn" })).toBeVisible();
});

test("the words on the tabs fit in a wide font", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await open(page, "formations/11-personnel/");
  for (const css of [":root { --sans: Verdana, sans-serif }", ".tabbar, .tabs { letter-spacing: 0.05em }"]) {
    await page.addStyleTag({ content: css });
    const cut = await page.evaluate(() =>
      [...document.querySelectorAll(".tabbar, .tabbar a, .tabs, .tabs a")]
        .filter((e) => e.scrollWidth > e.clientWidth)
        .map((e) => e.textContent!.trim()),
    );
    expect(cut, css).toEqual([]);
  }
});

test("the title and arrows stay on screen while the reader scrolls", async ({ page }) => {
  await open(page, "formations/11-personnel/");
  await page.getByRole("heading", { name: "How defenses respond" }).scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelector("#info")!.scrollIntoView());
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
  await page.getByRole("button", { name: "Next formation" }).tap();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("12 personnel");
});

test("a swipe changes the formation, and a scroll does not", { tag: "@safari" }, async ({ page }) => {
  await open(page, "formations/11-personnel/");
  const { y, height } = (await page.locator(".field").boundingBox())!;
  const middle = y + height / 2;
  await swipe(page, [300, middle], [120, middle + 5]);
  await expect(page).toHaveURL(/12-personnel\/$/);
  await swipe(page, [120, middle], [300, middle]);
  await expect(page).toHaveURL(/11-personnel\/$/);
  await swipe(page, [200, middle], [190, middle - 150]);
  await expect(page).toHaveURL(/11-personnel\/$/);
});

test("a player opens a sheet that never covers him", { tag: "@safari" }, async ({ page }) => {
  await open(page, "formations/11-personnel/");
  // The running back is the lowest player on the field.
  await page.evaluate(() => {
    const marker = document.querySelector('[aria-label="Running back"]')!;
    scrollBy(0, marker.getBoundingClientRect().bottom - innerHeight + 80);
  });
  const player = page.getByRole("button", { name: "Running back" });
  await player.tap();
  const sheet = page.getByRole("dialog");
  await expect(sheet).toContainText("Carries the ball");
  const box = (await sheet.boundingBox())!;
  const { width, height } = page.viewportSize()!;
  expect(box.width).toBe(width);
  await expect.poll(async () => Math.round((await sheet.boundingBox())!.y + box.height)).toBe(height);
  await expect
    .poll(async () => {
      const marker = (await player.boundingBox())!;
      return marker.y + marker.height < (await sheet.boundingBox())!.y;
    })
    .toBe(true);
  // Another player replaces the text without closing the sheet.
  await page.getByRole("button", { name: "Quarterback" }).tap();
  await expect(sheet).toContainText("throws the ball");
  const top = (await sheet.boundingBox())!.y;
  await swipe(page, [200, top + 20], [205, top + 120]);
  await expect(sheet).toBeHidden();
});

test("a touch near a player selects him", { tag: "@safari" }, async ({ page }) => {
  await open(page, "formations/11-personnel/");
  const marker = (await page.getByRole("button", { name: "Split end (X)" }).boundingBox())!;
  await page.touchscreen.tap(marker.x + marker.width / 2, marker.y + marker.height + 8);
  await expect(page.getByRole("dialog")).toContainText("Split end (X)");
});

test(
  "targets are at least 44 pixels, and form fields do not zoom the page",
  { tag: "@safari" },
  async ({ page }) => {
    for (const path of [
      "",
      "formations/",
      "offline/",
      "learn/",
      "stats/",
      "basics/",
      "basics/scoring/",
      "clock/",
      "clock/kneel-down/",
      "penalties/",
      "penalties/roughing-the-passer/",
      "positions/",
      "positions/guard/",
      "routes/",
      "routes/flood/",
      "coverages/cover-3/",
      "run-game/",
    ]) {
      await open(page, path);
      const small = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("a, button, select, input")]
          // Links inside a sentence are as tall as the text.
          // Players on the field are smaller, so a touch picks the nearest one.
          .filter((e) => e.checkVisibility() && !e.closest("p.note, .field svg"))
          .filter((e) => {
            const { width, height } = e.getBoundingClientRect();
            const zooms = e.matches("select, input") && parseFloat(getComputedStyle(e).fontSize) < 16;
            // A defined word is part of a sentence, but it gets extra height.
            if (e.matches(".term")) return height < 36;
            return width < 43.5 || height < 43.5 || zooms;
          })
          .map((e) => e.outerHTML.slice(0, 80)),
      );
      expect(small, path).toEqual([]);
    }
  },
);

test("visited pages open without a connection", async ({ page, context }) => {
  await open(page, "formations/cover-3/");
  await page.getByRole("button", { name: "Next formation" }).tap();
  await expect(page).toHaveURL(/cover-4\/$/);
  // The worker saves pages in the background.
  const saved = () =>
    page.evaluate(async () => {
      const keys = await (await caches.open("pages-v1")).keys();
      return keys.map((k) => new URL(k.url).pathname.replace("/football-explained/", "")).sort();
    });
  await expect.poll(saved).toEqual(["", "formations/cover-3/", "formations/cover-4/", "offline/"]);
  await context.setOffline(true);
  for (const [path, name] of [
    ["formations/cover-3/", "Cover 3"],
    ["formations/cover-4/?vs=trips", "Cover 4 (quarters)"],
    ["formations/dime/", "You're offline"],
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
  }
  // The diagram still responds, so its scripts were saved too.
  await open(page, "formations/cover-3/");
  await page.getByRole("button", { name: "Free safety" }).tap();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("the site can be installed", async ({ page, request }) => {
  await page.goto("");
  const link = await page.locator('link[rel="manifest"]').getAttribute("href");
  const manifest = await (await request.get(link!)).json();
  expect(manifest).toMatchObject({ display: "standalone", start_url: "/football-explained/" });
  for (const icon of manifest.icons) {
    const response = await request.get(icon.src);
    expect(response.headers()["content-type"]).toBe("image/png");
  }
});

test("long names fit in the title bar on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, "formations/11-personnel/");
  const next = page.getByRole("button", { name: "Next formation" });
  for (const side of ["Offense", "Defense", "Special teams"]) {
    await page.getByRole("link", { name: side, exact: true }).click();
    const first = await page.getByRole("heading", { level: 1 }).textContent();
    do {
      const fits = await page.locator(".name").evaluate((e) => e.scrollHeight <= e.clientHeight);
      expect(fits, page.url()).toBe(true);
      await next.click();
    } while ((await page.getByRole("heading", { level: 1 }).textContent()) !== first);
  }
});

test("a swipe and a near touch work on the position pages", { tag: "@safari" }, async ({ page }) => {
  await open(page, "positions/quarterback/");
  const { y, height } = (await page.locator(".field").boundingBox())!;
  await swipe(page, [300, y + height / 2], [120, y + height / 2]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Center");
  await open(page, "positions/");
  const marker = (await page.locator(".field").getByRole("button", { name: "Split end (X)" }).boundingBox())!;
  await page.touchscreen.tap(marker.x + marker.width / 2, marker.y + marker.height + 8);
  await expect(page.getByRole("dialog")).toContainText("Split end (X)");
  await page.getByRole("link", { name: "More about this position" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Wide receiver");
});

test("on a small phone, the formation summary starts on the first screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, "formations/cover-3/");
  const sum = (await page.locator("#sum").boundingBox())!;
  const bar = (await page.locator(".tabbar").boundingBox())!;
  expect(sum.y + 40).toBeLessThan(bar.y);
});

for (const path of ["formations/11-personnel/", "routes/smash/", "run-game/", "positions/guard/", "basics/"])
  for (const [width, height] of [
    [740, 360],
    [932, 430],
  ])
    test(`sideways at ${width}x${height}, the whole field shows: ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await open(page, path);
      const field = (await page.locator(".field:visible").first().boundingBox())!;
      expect(field.y).toBeGreaterThanOrEqual(0);
      expect(field.y + field.height).toBeLessThanOrEqual(height);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });

test("sideways, the text sits beside the field on a start screen", async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 360 });
  await open(page, "run-game/");
  const field = (await page.locator(".field").boundingBox())!;
  const play = (await page.locator(".player button").boundingBox())!;
  expect(play.x).toBeGreaterThan(field.x + field.width);
  expect(play.y + play.height).toBeLessThanOrEqual(360);
});
