import type { NextConfig } from "next";
import { cspReportEndpoint } from "./app/lib/datadog";

const isDev = process.env.NODE_ENV !== "production";

// Production CSP violations are reported to Datadog Log Management (source:csp-report).
const CSP_REPORT_GROUP = "csp-endpoint";
const cspReportUrl = cspReportEndpoint(
  "production",
  process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0"
);

const cspDirectives = [
  "default-src 'self'",
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com",
  "font-src 'self'",
  "connect-src 'self' https://formspree.io https://browser-intake-datadoghq.com https://*.browser-intake-datadoghq.com",
  "frame-src https://www.youtube-nocookie.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://formspree.io",
  ...(isDev
    ? []
    : [
        "upgrade-insecure-requests",
        // report-to for browsers with the Reporting API, report-uri for the rest (Firefox).
        `report-to ${CSP_REPORT_GROUP}`,
        `report-uri ${cspReportUrl}`,
      ]),
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: true,
  // dd-trace instruments these by hooking require(); bundling them would hide them from it.
  // pino must stay external so DD_LOGS_INJECTION adds trace ids to server logs.
  serverExternalPackages: ["dd-trace", "pino"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Content-Security-Policy", value: cspDirectives },
          ...(isDev
            ? []
            : [{ key: "Reporting-Endpoints", value: `${CSP_REPORT_GROUP}="${cspReportUrl}"` }]),
        ],
      },
      {
        source: "/",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "same-origin" }],
      },
      {
        source: "/resume",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "same-origin" }],
      },
      {
        source: "/architecture",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "same-origin" }],
      },
      {
        source: "/:page(use-cases|certifications|about|contact|privacy)",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "same-origin" }],
      },
      {
        source: "/writing((?!/[^/]+/opengraph-image).*)",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "same-origin" }],
      },
      {
        source: "/opengraph-image",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      },
      {
        source: "/about/opengraph-image",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      },
      {
        source: "/writing/:slug/opengraph-image",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/projects/computer-vision",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
