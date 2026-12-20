import AxeBuilder from "@axe-core/playwright";
import { expect, PAGES, test } from "./fixtures";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const path of PAGES) {
  test.describe(path, () => {
    test("loads without errors and with security headers", async ({ page, pageErrors }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);

      const headers = response!.headers();
      expect(headers["content-security-policy"]).toContain("report-to csp-endpoint");
      expect(headers["reporting-endpoints"]).toContain("browser-intake-datadoghq.com");
      expect(headers["x-content-type-options"]).toBe("nosniff");

      await expect(page.locator("h1")).toHaveCount(1);
      await page.waitForLoadState("load");
      expect(pageErrors).toEqual([]);
    });

    for (const scheme of ["light", "dark"] as const) {
      test(`has no WCAG A/AA violations in ${scheme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(path);
        await page.waitForLoadState("load");

        const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
        const summary = results.violations.map((violation) => ({
          rule: violation.id,
          impact: violation.impact,
          targets: violation.nodes.slice(0, 5).map((node) => node.target.join(" ")),
        }));
        expect(summary).toEqual([]);
      });
    }
  });
}

test("unknown pages return a real 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
});

test("the sitemap lists the privacy notice", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain("https://ryanjrichards.io/privacy");
});

test("/writing describes each article once in its JSON-LD", async ({ page }) => {
  await page.goto("/writing");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const nodes = blocks.flatMap((text) => {
    const data = JSON.parse(text);
    return data["@graph"] ?? [data];
  });
  const headlines = nodes.flatMap((node) => (node.headline ? [node.headline] : []));

  // Co-authors carry their LinkedIn profile, so search engines can tell them apart.
  const coAuthors = nodes.flatMap((node) => (Array.isArray(node.author) ? node.author : [])).filter((a) => a.name);
  expect(coAuthors.length).toBeGreaterThan(0);
  for (const coAuthor of coAuthors) expect(coAuthor.sameAs).toMatch(/^https:\/\/www\.linkedin\.com\/in\//);
  await expect(page.getByRole("link", { name: /^Cal Wilmott on LinkedIn/ })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/callaghan-wilmott-320581a7/"
  );
  expect(headlines.filter((h) => h.startsWith("Understanding LLM Context Windows"))).toHaveLength(1);
  expect(new Set(headlines).size).toBe(headlines.length);

  // Citations refer to an Article in the graph instead of restating it.
  const ids = new Set(nodes.map((node) => node["@id"]));
  const citations = nodes.flatMap((node) => (node.citation ? [node.citation] : []));
  expect(citations.length).toBeGreaterThan(0);
  for (const citation of citations) {
    expect(Object.keys(citation)).toEqual(["@id"]);
    expect(ids).toContain(citation["@id"]);
  }
});
