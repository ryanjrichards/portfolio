import { test as base, expect, type Page } from "@playwright/test";

export const PAGES = [
  "/",
  "/resume",
  "/writing",
  "/writing/enterprise-ai-coding-agents-context-wall",
  "/use-cases",
  "/certifications",
  "/about",
  "/contact",
  "/architecture",
  "/privacy",
  "/mcp-evaluation-checklist",
] as const;

type Fixtures = {
  /** Country that /api/geo reports, as Cloudflare's CF-IPCountry would. */
  country: string | null;
  /** Browser errors and failed requests, other than the third-party calls blocked here. */
  pageErrors: string[];
};

/**
 * Every test runs with Datadog and Formspree blocked, so test runs never send data to the
 * production Datadog org or deliver messages, and with /api/geo answering for `country`.
 */
export const test = base.extend<Fixtures>({
  country: ["US", { option: true }],
  pageErrors: async ({ page }, provide) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      const text = message.text();
      // Blocked third-party requests and the YouTube thumbnail are outside the site's control.
      if (/datadoghq|formspree|ytimg|net::ERR_FAILED|ERR_BLOCKED_BY_CLIENT/i.test(text)) return;
      errors.push(text);
    });
    await provide(errors);
  },
  page: async ({ page, country }, provide) => {
    await page.route(/browser-intake-datadoghq\.com/, (route) => route.abort("blockedbyclient"));
    await page.route(/formspree\.io/, (route) => route.abort("blockedbyclient"));
    await page.route(/i\.ytimg\.com/, (route) => route.abort("blockedbyclient"));
    await page.route("**/api/geo", (route) => route.fulfill({ json: { country } }));
    await provide(page);
  },
});

export { expect };

/** The Datadog RUM SDK's init configuration, or null when the SDK has not been initialized. */
export async function rumConfig(page: Page) {
  return page.evaluate(() => {
    const rum = (window as Window & {
      DD_RUM?: { getInitConfiguration?: () => { trackingConsent?: string } | undefined };
    }).DD_RUM;
    return rum?.getInitConfiguration?.() ?? null;
  });
}

/** Waits for load plus the idle period after which the site initializes Datadog. */
export async function waitForObservabilityWindow(page: Page) {
  await page.waitForLoadState("load");
  await page.waitForTimeout(3_000);
}
