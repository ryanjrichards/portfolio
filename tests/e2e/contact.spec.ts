import type { Page } from "@playwright/test";
import { expect, rumConfig, test, waitForObservabilityWindow } from "./fixtures";

// printf 'jane@example.com' | shasum -a 256
const JANE_ID = "8c87b489ce35cf2e2f39f80e282cb2e804932a56a213983eeeb428407d43b52d";
const JANE = {
  id: JANE_ID,
  name: "Jane Smith",
  email: "jane@example.com",
  identified_at: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
};

/** The user Datadog RUM attaches to events, or null when the SDK is not loaded. */
function rumUser(page: Page) {
  return page.evaluate(
    () => (window as Window & { DD_RUM?: { getUser?: () => object } }).DD_RUM?.getUser?.() ?? null
  );
}

/** Whether the `_dd_s` cookie, which holds the anonymous visitor ID, is set. */
function hasSessionCookie(page: Page) {
  return page.evaluate(() => document.cookie.split("; ").some((c) => c.startsWith("_dd_s=")));
}

/** Local storage keys where Datadog keeps user and campaign context across pages. */
function storedDatadogContextKeys(page: Page) {
  return page.evaluate(() => Object.keys(localStorage).filter((key) => key.startsWith("_dd_c_")));
}

async function sendMessage(page: Page) {
  await page.getByRole("textbox", { name: "Name" }).fill("Jane Smith");
  await page.getByRole("textbox", { name: "Email" }).fill("Jane@Example.com");
  await page.getByRole("textbox", { name: "Message" }).fill("Hello from the end-to-end test.");
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Your message was sent" })).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  // Registered after the fixture's blocking route, so it takes precedence for the form post.
  await page.route("https://formspree.io/f/**", (route) => route.fulfill({ json: { ok: true } }));
});

test.describe("contact theme", () => {
  const background = (page: Page) =>
    page.locator("#contact").evaluate((el) => getComputedStyle(el).backgroundColor);

  test("the /contact page follows the light theme and the dark theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/contact");
    expect(await background(page)).toBe("rgb(255, 255, 255)");
    await expect(page.getByRole("button", { name: "Send Message" })).toHaveCSS(
      "background-color",
      "rgb(14, 50, 37)"
    );

    await page.emulateMedia({ colorScheme: "dark" });
    expect(await background(page)).toBe("rgb(6, 24, 18)");
    await expect(page.getByRole("button", { name: "Send Message" })).toHaveCSS(
      "background-color",
      "rgb(194, 149, 94)"
    );
  });

  test("the home page keeps its dark contact band in light mode", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/#contact");
    await expect(page.getByRole("button", { name: "Send Message" })).toHaveCSS(
      "background-color",
      "rgb(194, 149, 94)"
    );
  });
});

test.describe("contact form", () => {
  test("flags empty required fields", async ({ page }) => {
    await page.goto("/#contact");
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("textbox", { name: "Name" })).toHaveAttribute("aria-invalid", "true");
  });

  test("sends the message, announces success, and allows another message", async ({ page }) => {
    await page.goto("/#contact");
    const requestPromise = page.waitForRequest("https://formspree.io/f/**");
    await sendMessage(page);

    expect((await requestPromise).postDataJSON()).toEqual({
      name: "Jane Smith",
      email: "jane@example.com",
      message: "Hello from the end-to-end test.",
    });

    await expect(page.getByRole("button", { name: "Send Message" })).toBeEnabled();
    await page.getByRole("textbox", { name: "Name" }).fill("Jane");
    await expect(page.getByRole("status").filter({ hasText: "Your message was sent" })).toHaveCount(0);
  });
});

test.describe("visitor identity in Datadog, outside the consent region", () => {
  test.use({ country: "US" });

  test("links the sender to the session, keeps it across pages, and forgets it on opt-out", async ({
    page,
  }) => {
    await page.goto("/contact");
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();
    expect(await rumUser(page)).toEqual({});

    await sendMessage(page);
    // The message itself is never part of the identity.
    await expect.poll(() => rumUser(page)).toEqual(JANE);

    await page.goto("/writing");
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();
    await expect.poll(() => rumUser(page)).toEqual(JANE);

    await page.goto("/privacy");
    await page.getByRole("button", { name: "Change analytics choice" }).click();
    await page.getByTestId("consent-banner").getByRole("button", { name: "Decline" }).click();
    await expect.poll(() => storedDatadogContextKeys(page)).toEqual([]);
    expect(await rumUser(page)).toEqual({});
    expect(await hasSessionCookie(page)).toBe(false);
  });

  test("keeps an identity sent before Datadog finished starting", async ({ page }) => {
    // Hold back the idle callback that starts Datadog, so the form is sent first.
    await page.addInitScript(() => {
      const held: Array<() => void> = [];
      (window as Window & { startDatadog?: () => void }).startDatadog = () => held.forEach((cb) => cb());
      window.requestIdleCallback = ((cb: () => void) => {
        held.push(cb);
        return held.length;
      }) as typeof window.requestIdleCallback;
    });
    await page.goto("/contact");
    await waitForObservabilityWindow(page);
    expect(await rumConfig(page)).toBeNull();

    await sendMessage(page);
    await page.evaluate(() => (window as Window & { startDatadog?: () => void }).startDatadog?.());
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();
    await expect.poll(() => rumUser(page)).toEqual(JANE);
  });

  test("tags a visit only with the campaign in its own landing URL", async ({ page }) => {
    const utm = () =>
      page.evaluate(
        () =>
          (window as Window & { DD_RUM?: { getGlobalContext?: () => Record<string, unknown> } }).DD_RUM
            ?.getGlobalContext?.() ?? null
      );
    await page.goto("/?utm_source=linkedin&utm_campaign=acme");
    await expect.poll(utm, { timeout: 10_000 }).toMatchObject({
      utm_source: "linkedin",
      utm_campaign: "acme",
    });

    await page.goto("/writing");
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();
    await expect.poll(utm).toEqual({});
  });
});

test.describe("visitor identity in Datadog, in the EU", () => {
  test.use({ country: "DE" });

  test("is never recorded before they allow analytics", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByTestId("consent-banner")).toBeVisible();
    await waitForObservabilityWindow(page);

    await sendMessage(page);
    expect(await rumConfig(page)).toBeNull();
    expect(await rumUser(page)).toBeNull();
    expect(await storedDatadogContextKeys(page)).toEqual([]);
  });

  test("is linked once they allow analytics", async ({ page }) => {
    await page.goto("/contact");
    await page.getByTestId("consent-banner").getByRole("button", { name: "Allow analytics" }).click();
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();

    await sendMessage(page);
    await expect.poll(() => rumUser(page)).toEqual(JANE);
  });
});

test.describe("press kit", () => {
  test("offers the headshot and copies the short bio", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/contact#press-kit");
    const kit = page.getByRole("region", { name: "Press kit" });
    await expect(kit.getByRole("img", { name: "Headshot of Ryan J. Richards" })).toBeVisible();
    await expect(kit.getByRole("link", { name: /Download headshot/ })).toHaveAttribute("download", /headshot\.jpg$/);
    const bio = kit.locator("blockquote");
    await expect(bio).toContainText("based in Greater Cleveland, Ohio");

    await kit.getByRole("button", { name: "Copy bio" }).click();
    await expect(kit.getByRole("status")).toHaveText("Bio copied to the clipboard.");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe((await bio.textContent())?.trim());
  });
});
