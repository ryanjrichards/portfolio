/**
 * Analytics consent for visitors covered by the GDPR, UK GDPR, Swiss FADP and the ePrivacy rules:
 * the EU, the rest of the EEA, the United Kingdom and Switzerland. Those visitors are asked before
 * Datadog RUM, Session Replay and Browser Logs load; everyone else is measured by default and can
 * opt out on /privacy.
 */

export type ConsentChoice = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "analytics-consent";

/** Opens the consent banner, whatever the visitor's region. */
export const CONSENT_PROMPT_EVENT = "consent:prompt";
/** Carries the visitor's new choice, as a ConsentChoice in `detail`. */
export const CONSENT_CHANGE_EVENT = "consent:change";

export const CONSENT_REGION_COUNTRIES: ReadonlySet<string> = new Set([
  // EU member states
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // Rest of the EEA
  "IS", "LI", "NO",
  // UK GDPR and Swiss FADP
  "GB", "CH",
]);

/** Atlantic time zones used by countries in CONSENT_REGION_COUNTRIES. */
const CONSENT_REGION_ATLANTIC_ZONES = new Set([
  "Atlantic/Reykjavik",
  "Atlantic/Canary",
  "Atlantic/Madeira",
  "Atlantic/Azores",
  "Atlantic/Faroe",
]);

/**
 * Whether a visitor must be asked for consent before analytics load.
 *
 * `country` is Cloudflare's CF-IPCountry value. When it is missing or not a real country
 * ("XX" unknown, "T1" Tor), the browser's time zone decides instead, leaning towards asking:
 * any European time zone counts as the consent region.
 */
export function requiresConsent(country: string | null | undefined, timeZone?: string): boolean {
  const code = country?.trim().toUpperCase();
  if (code && /^[A-Z]{2}$/.test(code) && code !== "XX" && code !== "T1") {
    return CONSENT_REGION_COUNTRIES.has(code);
  }
  if (!timeZone) return false;
  return timeZone.startsWith("Europe/") || CONSENT_REGION_ATLANTIC_ZONES.has(timeZone);
}

export function parseConsentChoice(value: unknown): ConsentChoice | null {
  return value === "granted" || value === "denied" ? value : null;
}

export function readStoredConsent(): ConsentChoice | null {
  try {
    return parseConsentChoice(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function storeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage can be unavailable (private mode, blocked storage): the choice then lasts for this page.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_CHANGE_EVENT, { detail: choice }));
}

export function openConsentPrompt(): void {
  window.dispatchEvent(new Event(CONSENT_PROMPT_EVENT));
}
