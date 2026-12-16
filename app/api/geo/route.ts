/**
 * Returns the visitor's country as Cloudflare reports it (CF-IPCountry), so the static pages can
 * decide whether to ask for analytics consent. The response varies per visitor and must never be
 * cached, by the browser or by Cloudflare.
 */
export function GET(request: Request) {
  const country = request.headers.get("cf-ipcountry")?.trim().toUpperCase() || null;

  return Response.json(
    { country },
    {
      headers: {
        "Cache-Control": "private, no-store",
        "CDN-Cache-Control": "no-store",
      },
    }
  );
}
