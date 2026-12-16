import { describe, expect, it } from "vitest";
import {
  CONSENT_REGION_COUNTRIES,
  parseConsentChoice,
  requiresConsent,
} from "../../app/lib/consent";

describe("requiresConsent", () => {
  it("asks visitors from the EU, EEA, UK and Switzerland", () => {
    for (const country of ["DE", "FR", "IE", "NO", "IS", "LI", "GB", "CH"]) {
      expect(requiresConsent(country)).toBe(true);
    }
  });

  it("covers all 27 EU member states, the 3 other EEA states, the UK and Switzerland", () => {
    expect(CONSENT_REGION_COUNTRIES.size).toBe(32);
  });

  it("does not ask visitors from elsewhere", () => {
    for (const country of ["US", "CA", "IN", "AU", "BR", "TR"]) {
      expect(requiresConsent(country)).toBe(false);
    }
  });

  it("lets the country win over the time zone", () => {
    expect(requiresConsent("US", "Europe/Paris")).toBe(false);
    expect(requiresConsent("DE", "America/New_York")).toBe(true);
  });

  it("normalizes case and whitespace", () => {
    expect(requiresConsent(" de ")).toBe(true);
  });

  it("falls back to the time zone when the country is missing or not a country", () => {
    for (const country of [null, undefined, "", "XX", "T1", "not-a-code"]) {
      expect(requiresConsent(country, "Europe/Berlin")).toBe(true);
      expect(requiresConsent(country, "America/Chicago")).toBe(false);
    }
  });

  it("treats European Atlantic time zones as the consent region", () => {
    expect(requiresConsent(null, "Atlantic/Reykjavik")).toBe(true);
    expect(requiresConsent(null, "Atlantic/Canary")).toBe(true);
    expect(requiresConsent(null, "Atlantic/Bermuda")).toBe(false);
  });

  it("does not ask when neither country nor time zone is known", () => {
    expect(requiresConsent(null)).toBe(false);
  });
});

describe("parseConsentChoice", () => {
  it("accepts only the two stored values", () => {
    expect(parseConsentChoice("granted")).toBe("granted");
    expect(parseConsentChoice("denied")).toBe("denied");
    expect(parseConsentChoice("yes")).toBeNull();
    expect(parseConsentChoice(null)).toBeNull();
  });
});
