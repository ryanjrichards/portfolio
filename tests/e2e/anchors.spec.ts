import { expect, test } from "./fixtures";

test.describe("section links", () => {
  test("a shared link opens a post at that section, clear of the navbar", async ({ page }) => {
    await page.goto("/writing/enterprise-ai-coding-agents-context-wall#where-grep-and-big-context-windows-fall-apart");
    const heading = page.getByRole("heading", { name: "Where grep and big context windows fall apart" });
    await expect(heading).toBeInViewport();
    const navBottom = await page.locator("header").first().evaluate((el) => el.getBoundingClientRect().bottom);
    const headingTop = await heading.evaluate((el) => el.getBoundingClientRect().top);
    expect(headingTop).toBeGreaterThanOrEqual(navBottom);
  });

  test("the # beside a heading links to it and copies the full link", async ({ page, context, browserName }) => {
    test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only here");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/privacy");
    const link = page.getByRole("link", { name: "Copy link to section: Contact form" });
    await expect(link).toHaveAttribute("href", "#contact-form");
    await link.click();
    await expect(page).toHaveURL(/\/privacy#contact-form$/);
    await expect(page.getByRole("status").filter({ hasText: "Link copied" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/\/privacy#contact-form$/);
  });

  test("use cases and /about sections can be linked directly", async ({ page }) => {
    await page.goto("/use-cases");
    await expect(page.getByRole("link", { name: /^Copy link to section: Migrating COBOL/ })).toHaveAttribute(
      "href",
      "#legacy-modernization"
    );
    await page.goto("/about#how-i-work");
    await expect(page.getByRole("heading", { name: "How I work" })).toBeInViewport();
  });
});
