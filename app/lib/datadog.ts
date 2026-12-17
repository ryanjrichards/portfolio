/**
 * Public Datadog browser settings, shared by the RUM/Logs loader and the CSP report endpoint in
 * next.config.ts. A client token is meant to be public: it can only send browser data to Datadog.
 */
export const DD_CLIENT_TOKEN = "pubb64caf2b317cae7c8c8f97049374fcf6";
export const DD_RUM_APPLICATION_ID = "f64eea10-d872-4f64-a263-a07392cf97b9";
/**
 * Links the RUM SDK to the settings managed under the RUM application's Remote Configuration page
 * in Datadog. Published values there override the init options in DatadogRum.tsx; until something
 * is published, the init options apply unchanged.
 */
export const DD_RUM_REMOTE_CONFIGURATION_ID = "e8adb86a-87a9-49b9-8b89-dbc92f2fbae7";
export const DD_SITE = "datadoghq.com";
export const DD_SERVICE = "portfolio";
export const DD_BROWSER_INTAKE_ORIGIN = "https://browser-intake-datadoghq.com";

/** Datadog's endpoint for Content-Security-Policy violation reports, sent to Log Management. */
export function cspReportEndpoint(env: string, version: string): string {
  const params = new URLSearchParams({
    "dd-api-key": DD_CLIENT_TOKEN,
    "dd-evp-origin": "content-security-policy",
    ddsource: "csp-report",
    ddtags: `service:${DD_SERVICE},env:${env},version:${version}`,
  });
  return `${DD_BROWSER_INTAKE_ORIGIN}/api/v2/logs?${params.toString()}`;
}

/** Window event the contact form sends after a message is delivered, to name the visitor. */
export const IDENTIFY_EVENT = "dd:identify";

/**
 * With storeContextsAcrossPages, Datadog keeps user and global context in local storage under
 * keys that start with this prefix (`_dd_c_rum_1`, `_dd_c_logs_2`, ...).
 */
export const DD_STORED_CONTEXT_PREFIX = "_dd_c_";

export type VisitorIdentity = { id: string; name: string; email: string };

/**
 * A stored identity is dropped this long after the visitor sent the form, so a shared or public
 * computer does not keep attributing other people's visits to them indefinitely.
 */
export const IDENTITY_TTL_MS = 90 * 24 * 60 * 60 * 1000;

/** Whether a stored identity's `identified_at` is missing, unreadable or past IDENTITY_TTL_MS. */
export function isIdentityExpired(identifiedAt: unknown, now: number): boolean {
  if (typeof identifiedAt !== "string") return true;
  const time = Date.parse(identifiedAt);
  return Number.isNaN(time) || now - time > IDENTITY_TTL_MS;
}

const SHA256_HEX = /^[0-9a-f]{64}$/;

/** Validates an identify event's detail, so only a well-formed identity reaches Datadog. */
export function parseVisitorIdentity(detail: unknown): VisitorIdentity | null {
  if (typeof detail !== "object" || detail === null) return null;
  const { id, name, email } = detail as Record<string, unknown>;
  if (typeof id !== "string" || !SHA256_HEX.test(id)) return null;
  if (typeof name !== "string" || typeof email !== "string") return null;
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();
  if (!trimmedName || trimmedName.length > 200) return null;
  if (!trimmedEmail.includes("@") || trimmedEmail.length > 254) return null;
  return { id, name: trimmedName, email: trimmedEmail };
}

/**
 * Datadog user id for a visitor: the SHA-256 of their lowercased email. Sessions stay linked by
 * id, and the email itself sits only in `usr.email`, so it can be removed without breaking links.
 * Returns null where Web Crypto is unavailable (non-secure contexts).
 */
export async function userIdFromEmail(email: string): Promise<string | null> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return null;
  const digest = await subtle.digest("SHA-256", new TextEncoder().encode(email.trim().toLowerCase()));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Removes the user and campaign context Datadog keeps in local storage. */
export function clearStoredDatadogContext(storage: Pick<Storage, "length" | "key" | "removeItem">) {
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    if (key?.startsWith(DD_STORED_CONTEXT_PREFIX)) keys.push(key);
  }
  for (const key of keys) storage.removeItem(key);
}
