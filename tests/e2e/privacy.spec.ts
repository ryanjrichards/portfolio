import type { Page } from "@playwright/test";
import { expect, rumConfig, test, waitForObservabilityWindow } from "./fixtures";

// Rules found with the CoreStory business-rules-extraction playbook that had no test.

const MESSAGE = "Private note: budget is 40k, please keep this between us.";

/** Records every event the site hands to Datadog: identity, custom actions and logs. */
async function recordDatadogEvents(page: Page) {
  await page.addInitScript(() => {
    const seen: Array<{ type: string; detail: unknown }> = [];
    (window as Window & { ddEvents?: typeof seen }).ddEvents = seen;
    for (const type of ["dd:identify", "dd:rum-action", "dd:log"]) {
      window.addEventListener(type, (event) =>
        seen.push({ type, detail: (event as CustomEvent).detail })
      );
    }
  });
}

function datadogEvents(page: Page) {
  return page.evaluate(
    () => (window as Window & { ddEvents?: Array<{ type: string; detail: unknown }> }).ddEvents ?? []
  );
}

function formspreeRequests(page: Page) {
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("formspree.io")) posts.push(request.postData() ?? "");
  });
  return posts;
}

test.describe("a visitor who declined analytics earlier", () => {
  test("has leftover Datadog identity, campaign tags and visitor cookie removed on their next visit", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem("analytics-consent", "denied");
      localStorage.setItem("_dd_c_rum_1", '{"email":"jane@example.com"}');
      localStorage.setItem("_dd_c_logs_2", '{"utm_source":"linkedin"}');
      document.cookie = "_dd_s=id=abc; Path=/";
    });
    await page.goto("/");
    await waitForObservabilityWindow(page);

    expect(await rumConfig(page)).toBeNull();
    expect(
      await page.evaluate(() => Object.keys(localStorage).filter((key) => key.startsWith("_dd_c_")))
    ).toEqual([]);
    expect(await page.evaluate(() => document.cookie.includes("_dd_s="))).toBe(false);
    expect(await page.evaluate(() => localStorage.getItem("analytics-consent"))).toBe("denied");
  });
});

test.describe("region lookup", () => {
  test("asks the server for the visitor's country once per visit, not on every page", async ({ page }) => {
    let lookups = 0;
    page.on("request", (request) => {
      if (new URL(request.url()).pathname === "/api/geo") lookups += 1;
    });

    await page.goto("/");
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();
    await page.goto("/writing");
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();

    expect(lookups).toBe(1);
  });
});

test.describe("contact form and Datadog", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("https://formspree.io/f/**", (route) => route.fulfill({ json: { ok: true } }));
  });

  test("never hands the message text to Datadog", async ({ page }) => {
    await recordDatadogEvents(page);
    await page.goto("/contact");
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();

    await page.getByRole("textbox", { name: "Name" }).fill("Jane Smith");
    await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill(MESSAGE);
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("status").filter({ hasText: "Your message was sent" })).toBeVisible();

    const events = await datadogEvents(page);
    // The recorder saw the send, so an empty result below is meaningful.
    expect(events.map((event) => event.type)).toEqual(
      expect.arrayContaining(["dd:identify", "dd:rum-action", "dd:log"])
    );
    expect(JSON.stringify(events)).not.toContain("budget");
  });

  test("silently drops a submission that fills the hidden honeypot field", async ({ page }) => {
    const posts = formspreeRequests(page);
    await recordDatadogEvents(page);
    await page.goto("/contact");

    await page.getByRole("textbox", { name: "Name" }).fill("Spam Bot");
    await page.getByRole("textbox", { name: "Email" }).fill("bot@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill(MESSAGE);
    // Bots fill every field; people never see this one. Set it as React would see typing.
    await page.locator('input[name="_gotcha"]').evaluate((input: HTMLInputElement) => {
      const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      setValue.call(input, "https://spam.example");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await page.getByRole("button", { name: "Send Message" }).click();

    // The bot is told it worked, so it has no reason to retry.
    await expect(page.getByRole("status").filter({ hasText: "Your message was sent" })).toBeVisible();
    expect(posts).toEqual([]);
    const events = await datadogEvents(page);
    expect(events.filter((event) => event.type === "dd:identify")).toEqual([]);
    expect(events).toContainEqual({
      type: "dd:log",
      detail: { level: "warn", message: "Contact form honeypot triggered", context: { form: "contact" } },
    });
  });
});
