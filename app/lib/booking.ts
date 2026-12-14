const DEFAULT_BOOKING_URL = "https://calendar.app.google/yyoPY4YQosmFhcRj8";

/**
 * Returns the configured HTTPS calendar booking URL (or the default Google Calendar link).
 * Set NEXT_PUBLIC_BOOKING_URL at build time to override without code changes.
 */
export function getBookingUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || DEFAULT_BOOKING_URL;
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
