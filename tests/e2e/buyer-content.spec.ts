import { expect, test } from "./fixtures";

test.describe("buyer content", () => {
  test("use cases read Problem, Approach, Outcome and link to the matching post", async ({ page }) => {
    await page.goto("/use-cases");
    const legacy = page.getByRole("article", { name: /Migrating COBOL/ });
    for (const term of ["Problem", "Approach", "Outcome"]) {
      await expect(legacy.getByText(term, { exact: true })).toBeVisible();
    }
    await expect(
      legacy.getByRole("link", { name: "where grep and vector search miss hidden rules in legacy code" })
    ).toHaveAttribute("href", "/writing/enterprise-ai-coding-agents-context-wall");
  });

  test("use case outcomes show labeled, sourced figures", async ({ page }) => {
    await page.goto("/use-cases");
    const ai = page.getByRole("article", { name: /Stopping AI pull requests/ });
    await expect(ai).toContainText("4–36%");
    await expect(ai).toContainText("40–74%");
    await expect(ai.getByRole("link", { name: /CoreStory benchmark, CoreStory/ })).toHaveAttribute("href", /^https:\/\/corestory\.ai\/post\//);
    const legacy = page.getByRole("article", { name: /Migrating COBOL/ });
    await expect(legacy.getByRole("link", { name: /Customer-reported, CoreStory/ })).toBeVisible();
  });

  test("the rules-to-tests case cites figures measured on this site's public tests", async ({ page }) => {
    await page.goto("/use-cases");
    const card = page.getByRole("article", { name: /Finding the rules nobody wrote down/ });
    await expect(card).toContainText("13 of 15");
    await expect(card).toContainText("5 of 5");
    await expect(card.getByRole("link", { name: /Measured on this site, GitHub/ }).first()).toHaveAttribute(
      "href",
      /^https:\/\/github\.com\/ryanjrichards\/portfolio\/blob\/main\/tests\//
    );
    await expect(
      card.getByRole("link", { name: "how I ran the playbooks on this site, step by step" })
    ).toHaveAttribute("href", "/writing/corestory-playbooks-privacy-rules-to-tests");
  });

  test("posts link back to the use cases they support", async ({ page }) => {
    await page.goto("/writing/enterprise-ai-coding-agents-context-wall");
    const related = page.getByRole("complementary", { name: "Where this comes up" });
    await expect(related.getByRole("link", { name: /stopping AI pull requests/ })).toHaveAttribute(
      "href",
      "/use-cases#ai-coding-at-scale"
    );
  });

  test("each post has its own OG image", async ({ page, request }) => {
    const images = new Set<string>();
    for (const slug of ["enterprise-ai-coding-agents-context-wall", "senior-se-to-enterprise-ae-discovery"]) {
      await page.goto(`/writing/${slug}`);
      const url = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      expect(url).toContain(`/writing/${slug}/opengraph-image`);
      const response = await request.get(new URL(url!).pathname + new URL(url!).search);
      expect(response.headers()["content-type"]).toBe("image/png");
      images.add(url!);
    }
    expect(images.size).toBe(2);
  });

  test("the homepage pairs Book a Call with the free checklist", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Free MCP Checklist" }).first()).toHaveAttribute(
      "href",
      "/mcp-evaluation-checklist"
    );
  });

  test("the checklist is ungated and printable", async ({ page }) => {
    await page.goto("/mcp-evaluation-checklist");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("MCP Evaluation Checklist for AI Coding Pilots");
    await expect(page.getByRole("textbox")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(3);
    await expect(page.getByRole("button", { name: "Print or save as PDF" })).toBeVisible();
  });

  test("the FAQ answers the buyer questions", async ({ page }) => {
    await page.goto("/");
    for (const question of [
      "How is CoreStory different from GitHub Copilot or Cursor?",
      "Does our code leave our environment?",
      "How long is a typical proof of value?",
    ]) {
      await expect(page.getByText(question, { exact: true })).toBeAttached();
    }
  });

  test("/resume shows the headline numbers before the role history", async ({ page }) => {
    await page.goto("/resume");
    const highlights = page.getByRole("region", { name: "Highlights" });
    await expect(highlights).toContainText("SE Overachiever of the Year");
    await expect(highlights).toContainText("426%");
    const stripTop = (await highlights.boundingBox())!.y;
    const historyTop = (await page.getByRole("heading", { name: "Work Experience" }).boundingBox())!.y;
    expect(stripTop).toBeLessThan(historyTop);
  });

  test("/about lists community roles", async ({ page }) => {
    await page.goto("/about");
    const community = page.getByRole("region", { name: "Community" });
    await expect(community).toContainText("Treasurer, Cardinal Meadow Court HOA");
  });
});

test.describe("hub page previews", () => {
  for (const path of ["/resume", "/use-cases", "/architecture", "/mcp-evaluation-checklist", "/writing", "/contact", "/certifications"]) {
    test(`${path} has its own og:image`, async ({ page, request }) => {
      await page.goto(path);
      const url = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      expect(new URL(url!).pathname).toBe(`${path}/opengraph-image`);
      const response = await request.get(new URL(url!).pathname + new URL(url!).search);
      expect(response.headers()["content-type"]).toBe("image/png");
    });
  }
});

test("/resume loads every logo up front, so Export PDF prints them", async ({ page }) => {
  await page.goto("/resume");
  const logos = page.locator("main img");
  expect(await logos.count()).toBeGreaterThan(10);
  for (const loading of await logos.evaluateAll((imgs) => imgs.map((img) => img.getAttribute("loading")))) {
    expect(loading).not.toBe("lazy");
  }
});
