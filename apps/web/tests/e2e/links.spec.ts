import { expect, test } from "@playwright/test";

const LESSON = "coverages/cover-3/";

test(
  "a defined word opens its definition, by pointer and by keyboard",
  { tag: "@safari" },
  async ({ page }) => {
    await page.goto(LESSON);
    await page.waitForLoadState("networkidle");
    const word = page.locator("#info a.term", { hasText: "seams" });
    await expect(word).toHaveCount(1);
    await word.click();
    const sheet = page.getByRole("dialog", { name: "Seam" });
    await expect(sheet).toContainText("between two zone defenders");
    // This page is the one that shows a seam, so only the list of terms is linked.
    await expect(sheet.getByRole("link")).toHaveText(["All terms"]);
    await sheet.getByRole("button", { name: "Close" }).click();
    await expect(sheet).toBeHidden();

    await word.focus();
    await page.keyboard.press("Enter");
    await expect(sheet).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(word).toBeFocused();
    await expect(page).toHaveURL(new RegExp(`${LESSON}$`));
  },
);

test("a definition links to the page that shows it", async ({ page }) => {
  await page.goto("run-game/counter/");
  await page.waitForLoadState("networkidle");
  await page.locator("#info a.term", { hasText: "pull" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "See it in Power" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Power");
});

test("the words still work after the formation changes", async ({ page }) => {
  await page.goto("formations/11-personnel/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Next formation" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("12 personnel");
  await page.locator("#info a.term").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("the last page of a section leads to the next section", { tag: "@safari" }, async ({ page }) => {
  await page.goto("routes/flat/");
  await expect(page.locator(".onward")).toHaveText("Next: Slant");
  await page.goto("routes/rb-screen/");
  await page.locator(".onward").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The run game");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("a defined word is a link to the Terms page", async ({ page }) => {
    await page.goto(LESSON);
    await page.locator("#info a.term", { hasText: "seams" }).click();
    await expect(page).toHaveURL(/terms\/#term-seam$/);
    await expect(page.locator("#term-seam")).toBeInViewport();
  });
});
