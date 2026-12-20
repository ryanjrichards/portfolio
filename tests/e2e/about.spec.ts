import { expect, test } from "./fixtures";

test.describe("/about", () => {
  test("shows Metro Jacksonville as the next move, outside the count of places lived", async ({ page }) => {
    await page.goto("/about");
    const places = page.locator("#places-title").locator("xpath=ancestor::section[1]");
    await expect(places.getByRole("listitem").filter({ hasText: "Next: Metro Jacksonville (2027)" })).toBeVisible();
    await expect(places.getByText("9 places · 5 countries")).toBeVisible();
    await expect(places.getByRole("listitem").filter({ hasText: "London" })).toContainText("United Kingdom");
  });

  test("lists each place once, on phones as on desktop", async ({ page }) => {
    await page.goto("/about");
    const places = page.locator("#places-title").locator("xpath=ancestor::section[1]");
    for (const city of ["Greater Philadelphia", "London", "Singapore", "Next: Metro Jacksonville (2027)"]) {
      await expect(places.getByRole("listitem").filter({ hasText: city })).toHaveCount(1);
    }
  });

  test("ends with links on to the writing and contact pages", async ({ page }) => {
    await page.goto("/about");
    const closing = page.getByRole("region", { name: "Back to work" });
    await expect(closing.getByRole("link", { name: /writing/i })).toHaveAttribute("href", "/writing");
    await expect(closing.getByRole("link", { name: /get in touch/i })).toHaveAttribute("href", "/contact");
  });
});
