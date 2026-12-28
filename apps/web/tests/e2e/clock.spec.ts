import { expect, test } from "@playwright/test";

test(
  "the reader's choices change the clock, and the address keeps them",
  { tag: "@safari" },
  async ({ page }) => {
    await page.goto("clock/");
    await page.waitForLoadState("networkidle");
    const bug = page.locator(".bug");
    await page.getByRole("button", { name: /Throw over the middle/ }).click();
    await expect(bug).toContainText("Running0:34");
    await page.getByRole("button", { name: /Call timeout/ }).click();
    await expect(bug).toContainText("Stopped0:34");
    await page.getByRole("button", { name: /Throw to the sideline/ }).click();
    await page.getByRole("button", { name: /Kick the field goal/ }).click();
    await expect(page.getByRole("heading", { name: "A 40-yard try with 0:28 left" })).toBeVisible();
    await expect(page).toHaveURL(/clock\/\?do=middle,timeout,sideline,kick$/);
    await page.reload();
    await expect(page.getByRole("heading", { name: "A 40-yard try with 0:28 left" })).toBeVisible();
    await page.getByRole("button", { name: "Undo the last choice" }).click();
    await expect(page.getByRole("button", { name: /Kick the field goal/ })).toBeVisible();
  },
);

test("a small phone shows the clock after each choice, and says why only a kick is left", async ({
  page,
  isMobile,
}) => {
  if (isMobile) await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("clock/");
  await page.waitForLoadState("networkidle");
  for (const name of [/over the middle/, /Hurry/, /over the middle/, /Let the clock run/]) {
    await page.getByRole("button", { name }).click();
    await expect(page.locator(".bug")).toBeInViewport({ ratio: 1 });
  }
  await expect(page.getByText(/Only the kick is left/)).toBeVisible();
});

test("the clock topic is one step from home and from the basics", async ({ page }) => {
  await page.goto("");
  await page.getByRole("main").getByRole("link", { name: "Clock and game management" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Clock and game management");
  await page.goto("basics/");
  await page.getByRole("link", { name: "The clock" }).click();
  await expect(page).toHaveURL(/clock\/$/);
});

test("clock screens fit", { tag: "@safari" }, async ({ page, isMobile }) => {
  const paths = [
    "",
    "clock-stops/",
    "timeouts/",
    "kneel-down/",
    "spike-and-runoff/",
    "go-for-it/",
    "replay/",
  ];
  for (const path of paths) {
    await page.goto(`clock/${path}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
    if (isMobile) continue;
    const box = (await page.locator(".screen").boundingBox())!;
    expect(box.y + box.height, path).toBeLessThanOrEqual(801);
  }
});

test("the scoreboard fits a small phone", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Computers have room.");
  await page.setViewportSize({ width: 360, height: 640 });
  for (const path of [
    "clock/",
    "clock/?do=middle,spike",
    "basics/?play=touchdown",
    "basics/?play=go-for-it",
  ]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    // Phones have different fonts. The spacing stands for a wide one, on a computer without Verdana too.
    for (const css of [
      "/* the usual font */",
      ":root { --sans: Verdana, sans-serif }",
      ".bug { letter-spacing: 0.06em }",
    ]) {
      await page.addStyleTag({ content: css });
      const cut = await page.evaluate(
        () =>
          [...document.querySelectorAll(".bug, .bug div, .bug dd")].filter(
            (e) => e.scrollWidth > e.clientWidth,
          ).length,
      );
      expect(cut, `${path} ${css}`).toBe(0);
    }
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the page shows one worked example", async ({ page }) => {
    await page.goto("clock/");
    await expect(page.getByRole("heading", { name: "One good way" })).toBeVisible();
    await expect(page.getByText("16 + 18 = 34 yards")).toBeVisible();
  });
});
