import { expect, test } from "./fixtures";

test.describe("navigation", () => {
  test("the primary nav lists the main pages, then Contact", async ({ page }) => {
    await page.goto("/writing");
    const nav = page.getByRole("navigation", { name: "Primary" });
    const trigger = nav.getByRole("button", { name: "Open navigation menu" });
    if (await trigger.isVisible()) await trigger.click();

    const links = nav.getByRole("link");
    await expect(links).toHaveText(["Use Cases", "Writing", "Resume", "Beyond Work", "Contact"]);
    await expect(nav.getByRole("link", { name: "Writing" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "Beyond Work" })).toHaveAttribute("href", "/about");
  });

  test("the footer keeps the supporting pages", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    for (const href of ["/certifications", "/architecture", "/privacy", "/about"]) {
      await expect(footer.locator(`a[href="${href}"]`)).toHaveCount(1);
    }
  });
});
