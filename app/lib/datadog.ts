/**
 * Public Datadog browser settings, shared by the RUM/Logs loader and the CSP report endpoint in
 * next.config.ts. A client token is meant to be public: it can only send browser data to Datadog.
 */
export const DD_CLIENT_TOKEN = "pubb64caf2b317cae7c8c8f97049374fcf6";
export const DD_RUM_APPLICATION_ID = "f64eea10-d872-4f64-a263-a07392cf97b9";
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
