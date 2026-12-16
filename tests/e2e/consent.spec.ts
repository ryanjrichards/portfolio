import { expect, rumConfig, test, waitForObservabilityWindow } from "./fixtures";

test.describe("visitor outside the consent region", () => {
  test.use({ country: "US" });

  test("is measured without a banner", async ({ page }) => {
    await page.goto("/");
    await expect
      .poll(() => rumConfig(page), { timeout: 10_000 })
      .toMatchObject({ trackingConsent: "granted" });
    await expect(page.getByTestId("consent-banner")).toHaveCount(0);
  });

  test("can opt out on the privacy page", async ({ page }) => {
    await page.goto("/privacy");
    await page.getByRole("button", { name: "Change analytics choice" }).click();
    await page.getByTestId("consent-banner").getByRole("button", { name: "Decline" }).click();
    await expect(page.getByText("You have declined analytics.")).toBeVisible();

    await page.goto("/");
    await waitForObservabilityWindow(page);
    expect(await rumConfig(page)).toBeNull();
  });
});

test.describe("visitor in the EU", () => {
  test.use({ country: "DE" });

  test("is asked first, and nothing loads until they allow it", async ({ page }) => {
    await page.goto("/");
    const banner = page.getByTestId("consent-banner");
    await expect(banner).toBeVisible();
    await waitForObservabilityWindow(page);
    expect(await rumConfig(page)).toBeNull();

    await banner.getByRole("button", { name: "Allow analytics" }).click();
    await expect(banner).toHaveCount(0);
    await expect
      .poll(() => rumConfig(page), { timeout: 10_000 })
      .toMatchObject({ trackingConsent: "granted" });

    await page.reload();
    await expect
      .poll(() => rumConfig(page), { timeout: 10_000 })
      .toMatchObject({ trackingConsent: "granted" });
    await expect(page.getByTestId("consent-banner")).toHaveCount(0);
  });

  test("who declines is not asked again and not measured", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("consent-banner").getByRole("button", { name: "Decline" }).click();

    await page.reload();
    await waitForObservabilityWindow(page);
    await expect(page.getByTestId("consent-banner")).toHaveCount(0);
    expect(await rumConfig(page)).toBeNull();
  });
});

test.describe("visitor whose country is unknown", () => {
  test.use({ country: null, timezoneId: "Europe/Paris" });

  test("is asked when their time zone is European", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("consent-banner")).toBeVisible();
  });
});
