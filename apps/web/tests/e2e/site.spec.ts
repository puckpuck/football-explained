import { expect, test } from "@playwright/test";

const noSidewaysScroll = (page: import("@playwright/test").Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

test("home leads a new fan to the game, and others to positions", async ({ page }) => {
  await page.goto("");
  await expect(page.getByRole("link", { name: "See how the game works" })).toHaveAttribute(
    "href",
    /basics\/$/,
  );
  await page.getByRole("link", { name: "Go to positions" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Positions" })).toBeVisible();
});

test("the play on Home moves, and can pause", { tag: "@safari" }, async ({ page }) => {
  await page.goto("");
  // On a slow machine the play could end before the test is done, so let it repeat.
  await page.locator(".home-play").evaluate((e) => e.style.setProperty("--times", "infinite"));
  const place = () =>
    page.locator(".home-play .go").evaluateAll((all) => all.map((e) => getComputedStyle(e).transform).join());
  await expect(page.locator(".home-play .go").first()).toBeInViewport();
  const start = await place();
  await expect.poll(place).not.toBe(start);
  await page.getByRole("button", { name: "Pause" }).click();
  await page.waitForTimeout(100);
  const paused = await place();
  await page.waitForTimeout(300);
  expect(await place()).toBe(paused);
  await page.getByRole("button", { name: "Play" }).click();
  await expect.poll(place).not.toBe(paused);
});

test("the button on Home says what the play does", { tag: "@safari" }, async ({ page }) => {
  // The page is drawn before its styles arrive, as on a slow connection.
  await page.route("**/*.css", async (route) => {
    await new Promise((done) => setTimeout(done, 400));
    await route.continue();
  });
  await page.addInitScript(() => {
    addEventListener("animationend", () => (document.documentElement.dataset.ended = "yes"), true);
    // Reading a style makes the browser work with the styles that it has so far.
    const early = setInterval(() => {
      for (const e of document.querySelectorAll(".go")) void getComputedStyle(e).transform;
      if (document.readyState === "complete") clearInterval(early);
    }, 20);
  });
  await page.goto("");
  const figure = page.locator(".home-play");
  await figure.evaluate((e) => e.style.setProperty("--times", "infinite"));
  const button = figure.getByRole("button");
  await expect(button).toHaveText("Pause");
  await expect(page.locator("html")).not.toHaveAttribute("data-ended");
  await figure.evaluate((e) => {
    e.style.setProperty("--times", "3");
    for (const a of e.getAnimations({ subtree: true })) a.finish();
  });
  await expect(button).toHaveText("Play again");
  await button.click();
  await expect(button).toHaveText("Pause");
});

test("the play on Home stands still for a reader who asks for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.getByRole("button", { name: "Pause" })).toBeHidden();
});

test("a phone shows the whole play on the first screen of Home", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  for (const [width, height] of [
    [360, 640],
    [740, 360],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("");
    await expect(page.locator(".home-play svg")).toBeInViewport({ ratio: 1 });
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("each formation page carries its own text", async ({ page }) => {
    await page.goto("formations/cover-3/");
    await expect(page).toHaveTitle(/Cover 3/);
    await expect(page.getByRole("heading", { level: 1, name: "Cover 3" })).toBeVisible();
    await expect(page.getByText("Four vertical routes can overload")).toBeVisible();
    // The player notes are on the page too, and nothing asks the reader to select a player.
    await page.getByText("What each letter means").click();
    await expect(page.getByText("Covers the outside receivers.")).toBeVisible();
    await expect(page.getByText("Select a player")).toBeHidden();
    await page.goto("formations/11-personnel/");
    await page.getByText("How it meets the line rules").click();
    await expect(page.getByText("On the line (7):")).toBeVisible();
  });
});

test("next, Back, and the address stay in step", { tag: "@safari" }, async ({ page }) => {
  await page.goto("formations/11-personnel/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Next formation" }).click();
  await expect(page).toHaveURL(/12-personnel\/$/);
  await expect(page).toHaveTitle(/12 personnel/);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("11 personnel");
});

test(
  "player popup stays inside its space and closes three ways",
  { tag: "@safari" },
  async ({ page, isMobile }) => {
    await page.goto("formations/12-personnel/");
    await page.waitForLoadState("networkidle");
    const player = page.getByRole("button", { name: "Second tight end (U)" });
    const popup = page.getByRole("dialog");
    await player.click();
    await expect(popup).toContainText("Often lines up off the line");
    // A computer keeps the popup inside the field. A phone shows a sheet at the bottom of the screen.
    const screen = { x: 0, y: 0, ...page.viewportSize()! };
    const field = isMobile ? screen : (await page.locator(".field").boundingBox())!;
    // Wait for the sheet to finish sliding in.
    await popup.evaluate((e) => Promise.all(e.getAnimations().map((a) => a.finished)));
    const box = (await popup.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(field.x);
    expect(box.x + box.width).toBeLessThanOrEqual(field.x + field.width);
    expect(box.y).toBeGreaterThanOrEqual(field.y);
    expect(box.y + box.height).toBeLessThanOrEqual(field.y + field.height);
    await page.getByRole("button", { name: "Close" }).click();
    await expect(popup).toBeHidden();
    await player.click();
    await page.getByRole("heading", { level: 1 }).click();
    await expect(popup).toBeHidden();
    await player.click();
    await page.keyboard.press("Escape");
    await expect(popup).toBeHidden();
  },
);

test("dashed line explains the line rules", async ({ page }) => {
  await page.goto("formations/11-personnel/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: /Dashed line/ }).press("Enter");
  await expect(page.getByRole("dialog")).toContainText("On the line (7): X, LT, LG, C, RG, RT, Y");
});

test("theme choice survives a reload", async ({ page }) => {
  await page.goto("");
  await page.getByRole("button", { name: "Switch theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("pages fit the screen width without errors", { tag: "@safari" }, async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const path of ["", "formations/", "formations/kickoff/", "formations/cover-6/"]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    expect(await noSidewaysScroll(page), path).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("desktop explorer fits one screen", { tag: "@safari" }, async ({ page, isMobile }) => {
  test.skip(isMobile, "Phones use the stacked layout.");
  await page.goto("formations/");
  const box = (await page.locator(".screen").boundingBox())!;
  expect(box.y + box.height).toBeLessThanOrEqual(801);
});

test("the opponent and pointed-out players live in the address", async ({ page }) => {
  await page.goto("formations/11-personnel/?vs=dime&show=x,h");
  const opponent = page.getByLabel("Opponent");
  await expect(opponent).toHaveValue("dime");
  await expect(page.locator(".p.lit")).toHaveCount(2);
  await opponent.selectOption({ label: "Hide opponent" });
  await expect(page).toHaveURL(/\?vs=none&show=x,h$/);
  await page.reload();
  await expect(opponent).toHaveValue("none");
});

test("the popup works by keyboard", { tag: "@safari" }, async ({ page }) => {
  await page.goto("formations/11-personnel/");
  await page.waitForLoadState("networkidle");
  const player = page.getByRole("button", { name: "Quarterback", exact: true });
  await player.press("Enter");
  await expect(page.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(player).toBeFocused();
  // Arrow keys must not take the reader away from the player.
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("11 personnel");
});

test("the header has room for eight topics at 1024px", async ({ page, isMobile }) => {
  test.skip(isMobile);
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("");
  const height = await page.locator(".site nav").evaluate((nav) => {
    for (const name of ["Penalties", "Clock"]) {
      if (nav.textContent!.includes(name)) continue;
      const link = nav.lastElementChild!.cloneNode() as Element;
      link.textContent = name;
      nav.append(link);
    }
    return nav.getBoundingClientRect().height;
  });
  expect(height).toBeLessThan(50);
});

for (const path of ["basics/", "clock/"])
  test(`the field has room on a tablet: ${path}`, async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto(path);
    expect((await page.locator(".field:visible").first().boundingBox())!.width).toBeGreaterThan(450);
    const bug = page.locator(".bug");
    expect(await bug.evaluate((b) => b.scrollWidth - b.clientWidth)).toBeLessThanOrEqual(0);
  });

/* Each page loads only the content that it shows. Raise a limit only for something a reader gets. */
for (const [path, limit] of [
  ["", 10],
  ["terms/", 10],
  ["routes/", 10],
  ["formations/", 340],
  ["positions/guard/", 270],
  ["routes/smash/", 270],
  ["basics/", 270],
  ["basics/downs/", 270],
  ["clock/", 270],
  ["penalties/", 270],
  ["penalties/roughing-the-passer/", 10],
  ["penalties/accept-or-decline/", 270],
] as const)
  test(`the scripts stay under ${limit} kB: ${path || "home"}`, async ({ page, isMobile }) => {
    test.skip(isMobile, "Both sizes load the same files.");
    const sizes: Promise<number>[] = [];
    page.on("response", (r) => {
      if (r.url().endsWith(".js") && !r.url().endsWith("/sw.js")) sizes.push(r.body().then((b) => b.length));
    });
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const total = (await Promise.all(sizes)).reduce((sum, n) => sum + n, 0);
    expect(total / 1000).toBeLessThan(limit);
    expect(total).toBeGreaterThan(0);
  });
