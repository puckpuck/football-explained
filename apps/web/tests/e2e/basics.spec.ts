import { expect, test } from "@playwright/test";

test("the drive steps through downs, spots, and score", async ({ page }) => {
  await page.goto("basics/");
  await page.waitForLoadState("networkidle");
  const bug = page.locator(".bug");
  const next = page.getByRole("button", { name: "Next play" }).first();
  await expect(bug).toContainText("Kickoff");
  await expect(page.getByRole("button", { name: "Previous play" })).toBeDisabled();
  await next.click();
  await expect(bug).toContainText("1st & 10");
  await expect(bug).toContainText("Own 30");
  await next.click();
  await expect(bug).toContainText("2nd & 6");
  await expect(page).toHaveURL(/basics\/\?play=incomplete$/);
  await page.getByRole("button", { name: "1st & goal" }).click();
  await expect(bug.locator(".blue dd")).toHaveText("0");
  await page.goto("basics/?play=touchdown");
  await expect(bug.locator(".blue dd")).toHaveText("6");
  await page.keyboard.press("ArrowRight");
  await expect(bug.locator(".blue dd")).toHaveText("7");
});

test("a lesson shows its pictures", async ({ page, isMobile }) => {
  await page.goto("basics/scoring/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Every way to score");
  if (isMobile) await expect(page.locator(".small .field")).toHaveCount(5);
  else {
    await page.getByRole("button", { name: "Show on the field" }).last().click();
    await expect(page.locator(".big svg")).toHaveAttribute("aria-label", /own end zone/);
  }
});

test("computer screens don't scroll, and nothing is wider than the screen", async ({ page, isMobile }) => {
  const paths = ["", "field/", "downs/", "scoring/", "fourth-down/", "possession/", "kickoffs/", "quarters/"];
  for (const path of paths) {
    await page.goto(`basics/${path}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
    if (isMobile) continue;
    const box = (await page.locator(".screen").boundingBox())!;
    expect(box.y + box.height, path).toBeLessThanOrEqual(801);
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the whole drive is on the page", async ({ page }) => {
    await page.goto("basics/");
    await expect(page.getByText("Six points.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Next play" })).toHaveCount(0);
  });
});
