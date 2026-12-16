/** Liveness check for the Docker HEALTHCHECK. */
export function GET() {
  return Response.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
}
