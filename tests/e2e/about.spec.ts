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

  test("shows the 2006 BMW 325i under Previously and supports accessible carousels on multi-photo vehicles", async ({
    page,
  }) => {
    await page.goto("/about");
    const garage = page.getByRole("region", { name: "Cars & motorcycles" });
    const previously = garage.getByRole("list", { name: "Previously" });
    await expect(previously.getByText("2006 · Learned to drive in")).toBeVisible();
    await expect(previously.getByText("BMW 325i")).toBeVisible();
    await expect(previously.getByText("3.0L inline-6 · 215 hp")).toBeVisible();

    // 3-photo BMW X5 carousel loops continuously from slide 3 back to slide 1.
    const x5 = garage.getByRole("region", { name: "BMW X5 40i photos" });
    const x5Next = x5.getByRole("button", { name: "Next BMW X5 40i photo" });
    const x5Nav = x5.getByRole("navigation", { name: "Choose BMW X5 40i photo" });
    const x5Status = x5.getByRole("status");

    await expect(x5Nav.getByRole("button", { name: "Show photo 1 of 3" })).toHaveAttribute("aria-current", "true");
    await x5Next.click();
    await expect(x5Nav.getByRole("button", { name: "Show photo 2 of 3" })).toHaveAttribute("aria-current", "true");
    await expect(x5Status).toHaveText("Photo 2 of 3");
    await x5Next.click();
    await expect(x5Nav.getByRole("button", { name: "Show photo 3 of 3" })).toHaveAttribute("aria-current", "true");
    await expect(x5Status).toHaveText("Photo 3 of 3");
    await x5Next.click();
    await expect(x5Nav.getByRole("button", { name: "Show photo 1 of 3" })).toHaveAttribute("aria-current", "true");
    await expect(x5Status).toHaveText("Photo 1 of 3");

    // Marker jumps to slide 3 directly.
    await x5Nav.getByRole("button", { name: "Show photo 3 of 3" }).click();
    await expect(x5Nav.getByRole("button", { name: "Show photo 3 of 3" })).toHaveAttribute("aria-current", "true");
    await expect(x5Status).toHaveText("Photo 3 of 3");

    // 2-photo BMW 325i carousel uses finite navigation and disables controls at the ends.
    const e90 = garage.getByRole("region", { name: "BMW 325i photos" });
    const e90Prev = e90.getByRole("button", { name: "Previous BMW 325i photo" });
    const e90Next = e90.getByRole("button", { name: "Next BMW 325i photo" });
    const e90Nav = e90.getByRole("navigation", { name: "Choose BMW 325i photo" });
    const e90Status = e90.getByRole("status");

    await expect(e90Prev).toBeDisabled();
    await expect(e90Next).toBeEnabled();
    await e90Next.click();
    await expect(e90Nav.getByRole("button", { name: "Show photo 2 of 2" })).toHaveAttribute("aria-current", "true");
    await expect(e90Status).toHaveText("Photo 2 of 2");
    await expect(e90Next).toBeDisabled();
    await expect(e90Prev).toBeEnabled();
    // Focus should shift to the opposite button when the active button becomes disabled.
    await expect(e90Prev).toBeFocused();
  });

  test("ends with one clear next step, a quieter link to the writing, and the press kit", async ({ page }) => {
    await page.goto("/about");
    const closing = page.getByRole("region", { name: /Working on legacy code/ });
    await expect(closing.getByRole("link", { name: "Start a conversation" })).toHaveAttribute("href", "/contact");
    await expect(closing.getByRole("link", { name: /writing/i })).toHaveAttribute("href", "/writing");
    await expect(closing.getByRole("link", { name: "Use the press kit" })).toHaveAttribute("href", "/contact#press-kit");
  });
});
