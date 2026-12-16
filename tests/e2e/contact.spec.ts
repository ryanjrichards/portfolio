import { expect, rumConfig, test } from "./fixtures";

test.describe("contact form", () => {
  test.beforeEach(async ({ page }) => {
    // Registered after the fixture's blocking route, so it takes precedence for the form post.
    await page.route("https://formspree.io/f/**", (route) =>
      route.fulfill({ json: { ok: true } })
    );
    await page.goto("/#contact");
  });

  test("flags empty required fields", async ({ page }) => {
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("textbox", { name: "Name" })).toHaveAttribute("aria-invalid", "true");
  });

  test("announces success, keeps the sender out of telemetry, and allows another message", async ({
    page,
  }) => {
    await expect.poll(() => rumConfig(page), { timeout: 10_000 }).not.toBeNull();

    const requestPromise = page.waitForRequest("https://formspree.io/f/**");
    await page.getByRole("textbox", { name: "Name" }).fill("Jane Smith");
    await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill("Hello from the end-to-end test.");
    await page.getByRole("button", { name: "Send Message" }).click();

    const request = await requestPromise;
    expect(request.postDataJSON()).toEqual({
      name: "Jane Smith",
      email: "jane@example.com",
      message: "Hello from the end-to-end test.",
    });

    const status = page.getByRole("status").filter({ hasText: "Your message was sent" });
    await expect(status).toBeVisible();

    // The visitor's name and email must never be attached to the Datadog session.
    const user = await page.evaluate(
      () => (window as Window & { DD_RUM?: { getUser?: () => object } }).DD_RUM?.getUser?.() ?? {}
    );
    expect(user).toEqual({});

    const button = page.getByRole("button", { name: "Send Message" });
    await expect(button).toBeEnabled();
    await page.getByRole("textbox", { name: "Name" }).fill("Jane");
    await expect(status).toHaveCount(0);
  });
});
