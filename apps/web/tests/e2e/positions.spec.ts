import { expect, test } from "@playwright/test";

test("a player on the start screen opens his page, for the same kind of play", async ({ page }) => {
  await page.goto("positions/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator(".field g.p[role=button]")).toHaveCount(22);
  await page.getByRole("button", { name: "Pass" }).click();
  await page.locator(".field").getByRole("button", { name: "Left tackle" }).click();
  await page.getByRole("link", { name: "More about this position" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Offensive tackle");
  await expect(page).toHaveURL(/positions\/tackle\/\?play=pass$/);
  await expect(page.getByRole("button", { name: /On a pass/ })).toHaveAttribute("aria-pressed", "true");
});

test("the run and pass switch changes the picture and the address", { tag: "@safari" }, async ({ page }) => {
  await page.goto("positions/guard/");
  await page.waitForLoadState("networkidle");
  const paths = () =>
    page
      .locator('.field polyline[stroke="var(--pick)"]')
      .evaluateAll((l) => l.map((e) => e.getAttribute("points")).join());
  const run = await paths();
  await page.getByRole("button", { name: /On a pass/ }).click();
  await expect.poll(paths).not.toBe(run);
  await expect(page).toHaveURL(/guard\/\?play=pass$/);
  await page.reload();
  await expect(page.getByRole("button", { name: /On a pass/ })).toHaveAttribute("aria-pressed", "true");
});

test("next and previous walk through the positions", async ({ page }) => {
  await page.goto("positions/");
  await page.goto("positions/quarterback/");
  await page.getByRole("link", { name: "Next position" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Center");
  await page.getByRole("link", { name: "Next position" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Guard");
  await page.getByRole("link", { name: "Previous position" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Center");
  // The steps replace each other, so Back leaves the list at once.
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Positions");
});

test("a formation leads to the position pages", async ({ page }) => {
  await page.goto("formations/3-4/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Nose tackle" }).click();
  await page.getByRole("link", { name: "More about this position" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nose tackle");
});

test("position pages fit the screen without errors", { tag: "@safari" }, async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const path of ["positions/", "positions/wide-receiver/", "positions/kicker/?play=kickoff"]) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
    const screen = page.locator(".screen");
    if (isMobile || !(await screen.count())) continue;
    const box = (await screen.boundingBox())!;
    expect(box.y + box.height, path).toBeLessThanOrEqual(801);
  }
  expect(errors).toEqual([]);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("a position page has both jobs, and the start screen has working links", async ({ page }) => {
    await page.goto("positions/");
    await page.locator(".field").getByRole("link", { name: "Center", exact: true }).click();
    await expect(page.getByText("On a run")).toBeVisible();
    await expect(page.getByText("On a pass")).toBeVisible();
  });
});
