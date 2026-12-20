import { expect, test } from "./fixtures";

test.describe("/about", () => {
  test("shows Metro Jacksonville as the next move, outside the count of places lived", async ({ page }) => {
    await page.goto("/about");
    const places = page.locator("#places-title").locator("xpath=ancestor::section[1]");
    // The card; on phones the map's key repeats the same line.
    await expect(places.getByRole("listitem").filter({ hasText: "Next: Metro Jacksonville (2027)" })).toBeVisible();
    await expect(places.getByText("9 places · 5 countries")).toBeVisible();
    // The phone map key also lists London, so check the card (rendered last).
    await expect(places.getByRole("listitem").filter({ hasText: "London" }).last()).toContainText("United Kingdom");
  });

  test("ends with links on to the writing and contact pages", async ({ page }) => {
    await page.goto("/about");
    const closing = page.getByRole("region", { name: "Back to work" });
    await expect(closing.getByRole("link", { name: /writing/i })).toHaveAttribute("href", "/writing");
    await expect(closing.getByRole("link", { name: /get in touch/i })).toHaveAttribute("href", "/contact");
  });
});
