import { expect, test } from "./fixtures";

test.describe("/about", () => {
  test("leads with who Ryan is: portrait, intro, career arc and how he works", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Global perspective, technical roots");
    await expect(page.getByRole("img", { name: "Ryan J. Richards", exact: true })).toHaveAttribute("loading", "eager");
    await expect(page.getByText(/based in Greater Cleveland, Ohio/)).toBeVisible();
    const principles = page.getByRole("region", { name: "How I work" });
    await expect(principles.getByRole("listitem")).toHaveCount(3);
  });

  test("labels every place on the maps, in no order, with Metro Jacksonville as the next move", async ({ page }) => {
    await page.goto("/about");
    const places = page.getByRole("region", { name: "Places I've called home" });
    await expect(places.getByText("9 places · 5 countries")).toBeVisible();
    // No numbered list under the maps: the maps carry the names.
    await expect(places.getByRole("listitem")).toHaveCount(0);
    const described = (await places.getByRole("img").evaluateAll((maps) => maps.map((m) => m.getAttribute("aria-label")))).join(" ");
    for (const city of ["Greater Philadelphia, Pennsylvania", "London, United Kingdom", "Singapore, Singapore", "Next: Metro Jacksonville (2027)"]) {
      expect(described).toContain(city);
    }
    expect(described).not.toMatch(/\(\d\)/);
    await expect(places.locator("svg text", { hasText: "PA" })).toHaveCount(1);
  });

  test("ends with one clear next step, a quieter link to the writing, and the press kit", async ({ page }) => {
    await page.goto("/about");
    const closing = page.getByRole("region", { name: /Working on legacy code/ });
    await expect(closing.getByRole("link", { name: "Start a conversation" })).toHaveAttribute("href", "/contact");
    await expect(closing.getByRole("link", { name: /writing/i })).toHaveAttribute("href", "/writing");
    await expect(closing.getByRole("link", { name: "Use the press kit" })).toHaveAttribute("href", "/contact#press-kit");
  });
});
