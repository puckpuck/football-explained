import { expect, test } from "@playwright/test";

test("a reader finds a foul by its name", { tag: "@safari" }, async ({ page }) => {
  await page.goto("penalties/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("searchbox").fill("holding");
  const fouls = page.getByRole("navigation", { name: "Fouls" });
  await expect(fouls.getByRole("link").first()).toContainText("holding");
  await expect(fouls.getByRole("link", { name: /False start/ })).toHaveCount(0);
  await page.getByRole("searchbox").fill("xylophone");
  await expect(page.getByText(/Nothing matches/)).toBeVisible();
  await page.getByRole("searchbox").fill("facemask");
  await fouls.getByRole("link", { name: /Face mask/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Face mask");
});

test("a reader finds a foul by the referee's signal, and the address keeps it", async ({
  page,
  isMobile,
}) => {
  await page.goto("penalties/");
  await page.waitForLoadState("networkidle");
  if (isMobile) await page.getByRole("button", { name: "By signal" }).click();
  await page.getByRole("button", { name: "Puts both hands on his hips" }).click();
  await expect(page).toHaveURL(/penalties\/\?signal=hands-on-hips$/);
  const fouls = page.getByRole("navigation", { name: "Fouls" });
  await expect(fouls.getByRole("link")).toHaveCount(3);
  await page.reload();
  await expect(fouls.getByRole("link")).toHaveCount(3);
  await page.getByRole("button", { name: "Show all signals" }).click();
  await expect(page).toHaveURL(/penalties\/$/);
  await expect(page.getByRole("button", { name: "Folds his arms" })).toBeVisible();
});

test(
  "penalty screens fit, and show the signal and the field",
  { tag: "@safari" },
  async ({ page, isMobile }) => {
    const paths = [
      "",
      "roughing-the-passer/",
      "block-in-the-back/",
      "kick-catch-interference/",
      "how-penalties-work/",
      "accept-or-decline/",
    ];
    for (const path of paths) {
      await page.goto(`penalties/${path}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
      if (isMobile) continue;
      const box = (await page.locator(".screen").boundingBox())!;
      expect(box.y + box.height, path).toBeLessThanOrEqual(801);
    }
    await page.goto("penalties/roughing-the-passer/");
    await expect(page.locator(".poses svg")).toHaveCount(2);
    await expect(page.locator(".poses svg").first()).toBeVisible();
    await expect(page.locator(".stage").getByRole("img").filter({ visible: true })).toHaveCount(1);
    await page.goto("penalties/block-in-the-back/");
    const field = (await page.locator(".stage").getByRole("img").filter({ visible: true }).boundingBox())!;
    expect(field.height).toBeGreaterThan(150);
  },
);

test("no signal card cuts its words", async ({ page, isMobile }) => {
  await page.goto("penalties/");
  await page.waitForLoadState("networkidle");
  if (isMobile) await page.getByRole("button", { name: "By signal" }).click();
  const cut = await page
    .locator(".signals button")
    .evaluateAll(
      (cards) => cards.filter((c) => c.scrollHeight > c.clientHeight || c.scrollWidth > c.clientWidth).length,
    );
  expect(cut).toBe(0);
});

test("a small phone shows what the foul is and the start of its cost", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Computers have room.");
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("penalties/face-mask/");
  await expect(page.locator(".what")).toBeInViewport({ ratio: 1 });
  const bottom = (selector: string) =>
    page.locator(selector).evaluate((e) => e.getBoundingClientRect().bottom);
  expect(await bottom(".what")).toBeLessThanOrEqual(await bottom(".name"));
  await expect(page.locator(".stage").getByRole("img").filter({ visible: true })).toBeInViewport({
    ratio: 0.6,
  });
});

test("penalties are one step from home and from the basics", async ({ page }) => {
  await page.goto("");
  await page.getByRole("main").getByRole("link", { name: "Penalties" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Penalties");
  await page.goto("basics/");
  await page.getByRole("main").getByRole("link", { name: "Penalties" }).click();
  await expect(page).toHaveURL(/penalties\/$/);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("every foul is listed and has a page", async ({ page }) => {
    await page.goto("penalties/");
    await page.getByRole("link", { name: /Hip-drop tackle/ }).click();
    await expect(page.getByRole("heading", { name: "What it costs" })).toBeVisible();
  });
});

test("the reader accepts or declines, and sees both outcomes side by side", async ({ page, isMobile }) => {
  if (isMobile) await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("penalties/accept-or-decline/");
  await page.waitForLoadState("networkidle");
  const answers = page.locator(".answers button");
  await expect(answers).toContainText(["3rd & 3", "1st & 10"]);
  const [a, b] = [(await answers.nth(0).boundingBox())!, (await answers.nth(1).boundingBox())!];
  expect(a.y).toBe(b.y);
  await answers.nth(0).click();
  await expect(page.getByRole("heading", { name: "Most teams decline here." })).toBeVisible();
  await page.goto("penalties/accept-or-decline/?play=close-call");
  await page.waitForLoadState("networkidle");
  await answers.nth(1).click();
  await expect(page.getByRole("heading", { name: /A close call/ })).toBeVisible();
  await page.getByRole("button", { name: "Start again" }).click();
  await expect(page).toHaveURL(/play=free-play$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("a foul with a drawing shows the players, the signal, and the cost", async ({ page }) => {
  await page.goto("penalties/offensive-holding/");
  await expect(page.locator(".foul-diagram .field")).toBeVisible();
  await expect(page.locator(".foul-diagram figcaption")).toContainText("The yellow ring");
  await expect(page.locator(".poses svg")).toBeVisible();
  await expect(page.locator(".foul-show .whole")).toBeVisible();
});
