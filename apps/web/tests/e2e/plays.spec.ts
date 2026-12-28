import { expect, test } from "@playwright/test";

test("a route on the tree opens its page", async ({ page }) => {
  await page.goto("routes/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator(".tree a")).toHaveCount(9);
  await page.locator(".tree").getByRole("link", { name: "Slant" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Slant");
});

test("a play runs, stops at the end, and can start again", async ({ page }) => {
  await page.goto("routes/slant-flat/");
  await page.waitForLoadState("networkidle");
  const slider = page.getByRole("slider", { name: "Moment of the play" });
  const ball = () => page.locator(".ball").getAttribute("transform");
  const start = await ball();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.getByRole("button", { name: "Play again" })).toBeVisible();
  expect(await ball()).not.toBe(start);
  await slider.focus();
  await page.keyboard.press("Home");
  expect(await ball()).toBe(start);
});

test("each version changes the picture and the address", async ({ page }) => {
  await page.goto("routes/smash/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: /cornerback stays short/ }).click();
  await expect(page).toHaveURL(/smash\/\?if=short-covered$/);
  await page.reload();
  await expect(page.getByRole("button", { name: /cornerback stays short/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("readers who ask for less motion see the end of the play at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("routes/slant-flat/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.getByRole("button", { name: "Play again" })).toBeVisible({ timeout: 500 });
});

test("play pages and start screens fit the screen without errors", async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const path of ["routes/", "routes/flood/", "positions/"]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
    if (isMobile) continue;
    const { y, height } = (await page.locator(".screen").boundingBox())!;
    expect(y + height, path).toBeLessThanOrEqual(801);
  }
  expect(errors).toEqual([]);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("a play page has every version in words", async ({ page }) => {
    await page.goto("routes/smash/");
    await expect(page.getByText("The short route is open in front of him.")).toBeVisible();
    await expect(page.getByText("The space behind him is open.")).toBeVisible();
    await expect(page.locator(".player")).toBeHidden();
  });
});
