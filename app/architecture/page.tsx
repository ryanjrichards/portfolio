import type { Metadata } from "next";
import Link from "next/link";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import FadeIn from "../components/FadeIn";
import Navbar from "../components/Navbar";
import { DEFAULT_OG_IMAGE_URL } from "../lib/og-url";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "How ryanjrichards.io is built and instrumented like a production service: CoreStory v3 code intelligence, Datadog APM, RUM-to-APM tracing, AppSec/ASM & Runtime SCA, Software Catalog, Deployment Events, Cloudflare edge telemetry, and 100×4 Lighthouse performance.",
  alternates: {
    canonical: "/architecture",
  },
  openGraph: {
    title: "Architecture | Ryan J. Richards",
    description:
      "CoreStory v3 code intelligence, full-stack Datadog APM, RUM, AppSec/SCA & Software Catalog, Cloudflare edge integration, and 100×4 Lighthouse + 3/3 Agentic Browsing.",
    siteName: "Ryan J. Richards",
    url: "/architecture",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Architecture | Ryan J. Richards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecture | Ryan J. Richards",
    description:
      "CoreStory v3 code intelligence, full-stack Datadog APM, RUM, AppSec/SCA & Software Catalog, Cloudflare edge integration, and 100×4 Lighthouse + 3/3 Agentic Browsing.",
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

const architectureJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://ryanjrichards.io/architecture#webpage",
      url: "https://ryanjrichards.io/architecture",
      name: "Architecture | Ryan J. Richards",
      description:
        "Production system architecture of ryanjrichards.io featuring CoreStory v3 knowledge graphs, full-stack Datadog APM, RUM-to-APM distributed tracing, AppSec/SCA, Software Catalog, Cloudflare edge integration, and agentic SEO.",
      isPartOf: { "@id": "https://ryanjrichards.io/#website" },
      about: { "@id": "https://ryanjrichards.io/#person" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://ryanjrichards.io",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Architecture",
          item: "https://ryanjrichards.io/architecture",
        },
      ],
    },
  ],
};

const proofMetrics = [
  { value: "100×4", label: "PageSpeed Insights (Desktop & Mobile)" },
  { value: "3 / 3", label: "Lighthouse Agentic Browsing" },
  { value: "MCP", label: "CoreStory Spec-Driven Code Intelligence" },
  { value: "100%", label: "Datadog RUM, APM & AppSec Coverage" },
];

const pillars = [
  {
    index: "01",
    title: "CoreStory v3 Code Intelligence",
    summary:
      "The repository is indexed in a local CoreStory v3 knowledge graph exposed to coding agents over stdio MCP so edits respect existing system rules.",
    details: [
      "Extracts grounded specs and business rules before changes begin",
      "Refreshes continuously with main so agent context stays aligned",
    ],
  },
  {
    index: "02",
    title: "Datadog Observability & AppSec",
    summary:
      "End-to-end telemetry and runtime security spanning browser RUM, Node.js APM, AppSec/SCA, Software Catalog, and deploy markers with zero render-blocking impact on Core Web Vitals.",
    details: [
      "Lazy-loaded browser telemetry paired with server-side dd-trace on Node 22",
      "Unified service tagging across CI Visibility, Synthetics, Code Security, and runtime",
    ],
  },
  {
    index: "03",
    title: "Cloudflare Edge & Modern Web Platform",
    summary:
      "Containerized Next.js application behind a TLS-terminating reverse proxy and Cloudflare SSL/TLS Full (Strict) edge, shipping modern baseline HTML and CSS.",
    details: [
      "Single 1-year HSTS preload, X-Frame-Options: DENY, scoped CORP headers & strict CSP",
      "Next.js 16 App Router (serverExternalPackages: dd-trace), React 19, Tailwind v4, Popover & <details>",
    ],
  },
  {
    index: "04",
    title: "SEO & Agentic Discoverability",
    summary:
      "Structured so search engines, human engineering leaders, and AI research agents retrieve verified facts in a single pass.",
    details: [
      "Route-scoped Schema.org JSON-LD (ProfilePage, Person, Article, FAQPage) & verified credential IDs",
      "/llms.txt, /llms-full.txt, per-post Markdown routes, and /feed.xml RSS",
    ],
  },
];

const datadogStack = [
  {
    eyebrow: "SERVER APM & OTEL",
    title: "dd-trace + Next.js OTel Spans",
    description:
      "Preloaded via NODE_OPTIONS on node:22-slim with DD_TRACE_OTEL_ENABLED, Node.js runtime metrics, log-trace injection, and Docker Autodiscovery labels.",
  },
  {
    eyebrow: "DISTRIBUTED TRACING",
    title: "RUM ↔ APM Trace Correlation",
    description:
      "Lazy-loaded @datadog/browser-rum v7 & Logs v7 propagate W3C tracecontext and Datadog headers across Cloudflare and reverse proxy to backend spans.",
  },
  {
    eyebrow: "RUNTIME & CODE SECURITY",
    title: "AppSec/ASM & Runtime SCA",
    description:
      "In-app threat detection (DD_APPSEC_ENABLED) and live dependency vulnerability tracking (DD_APPSEC_SCA_ENABLED) paired with Code Security v1.7 SAST, SCA, IaC & Secrets.",
  },
  {
    eyebrow: "SERVICE GOVERNANCE",
    title: "Software Catalog",
    description:
      "Repo-native service.datadog.yaml registers service:portfolio ownership, docs, RUM appId, APM, Synthetics, CI Visibility, and security metadata.",
  },
  {
    eyebrow: "RELEASE VERIFICATION",
    title: "Deployment Events & Synthetics",
    description:
      "deploy.yml emits a tagged Datadog Deployment Event immediately after docker compose up -d --build, followed by CI source maps and service:portfolio Synthetic checks.",
  },
  {
    eyebrow: "EDGE TELEMETRY",
    title: "Cloudflare Edge Integration",
    description:
      "Scoped Cloudflare API integration streams zone analytics, cache hit ratio, edge 4xx/5xx, and WAF/bot threat telemetry alongside optional Logpush pipelines.",
  },
];

export default function ArchitecturePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(architectureJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="section-parallax-scope relative overflow-clip pt-24 pb-20 bg-white dark:bg-racing-950 min-h-dvh"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[30rem] w-[30rem] rounded-full bg-tan-300/15 dark:bg-tan-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="section-parallax-layer pointer-events-none absolute inset-0 bg-architectural-grid opacity-45 dark:opacity-20 [mask-image:radial-gradient(85%_75%_at_50%_30%,#000_25%,transparent_100%)]"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          {/* Editorial Header */}
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                  SYSTEM ARCHITECTURE
                </p>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-racing-900 dark:text-white leading-[1.1] mb-4">
                Built and measured{" "}
                <span className="text-racing-700 dark:text-tan-300">
                  like a production service.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-tan-900/80 dark:text-tan-100/80 max-w-2xl leading-relaxed">
                How ryanjrichards.io pairs CoreStory v3 code intelligence with Datadog APM, RUM,
                AppSec, Software Catalog, and Cloudflare edge telemetry.
              </p>
            </div>
            <a
              href="https://github.com/ryanjrichards/portfolio"
              target="_blank"
              rel="noopener noreferrer"
              data-rum-action="architecture_github_source"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-racing-700 text-white text-sm font-medium rounded hover:bg-racing-800 dark:bg-tan-400 dark:text-racing-950 dark:hover:bg-tan-300 transition-colors shrink-0 self-start sm:self-end"
            >
              <span>View Source</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* Proof Ribbon */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {proofMetrics.map((item, idx) => (
              <FadeIn key={item.label} stagger={idx as 0 | 1 | 2 | 3} className="flex">
                <dl
                  data-spotlight
                  className="surface-card surface-card-interactive overflow-clip flex flex-col-reverse justify-end rounded-xl border border-tan-200 dark:border-tan-400/20 bg-tan-50/70 dark:bg-racing-900/75 p-5 w-full hover:border-tan-400/80"
                >
                  <dt className="mt-1.5 text-sm text-tan-800/80 dark:text-tan-200/80 leading-snug">
                    {item.label}
                  </dt>
                  <dd className="font-display text-2xl sm:text-3xl font-semibold text-racing-800 dark:text-tan-300 tracking-tight tabular-nums">
                    {item.value}
                  </dd>
                </dl>
              </FadeIn>
            ))}
          </div>

          {/* System Architecture Diagram */}
          <ArchitectureDiagram />

          {/* 4-Pillar Breakdown */}
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {pillars.map((pillar, idx) => (
              <FadeIn key={pillar.index} stagger={(idx % 2) as 0 | 1} className="flex">
                <section
                  data-spotlight
                  className="surface-card surface-card-interactive relative overflow-clip rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/60 dark:bg-racing-900/65 p-6 sm:p-7 w-full hover:border-tan-400/80"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-racing-700/70 via-tan-400/80 to-tan-300/60"
                  />
                  <div className="flex items-center justify-between gap-3 mb-3 pt-1">
                    <span className="text-xs font-semibold tracking-[0.2em] uppercase text-tan-600 dark:text-tan-300">
                      {pillar.index} / LAYER
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-racing-900 dark:text-white mb-3">
                    {pillar.title}
                  </h2>
                  <p className="text-[15px] text-tan-900/80 dark:text-tan-100/80 leading-relaxed mb-4">
                    {pillar.summary}
                  </p>
                  <ul className="space-y-2 border-t border-tan-200/80 dark:border-tan-400/15 pt-4">
                    {pillar.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex gap-2.5 text-sm text-tan-900/85 dark:text-tan-100/85 leading-relaxed"
                      >
                        <span
                          className="w-2 h-px bg-tan-500 dark:bg-tan-400 shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </FadeIn>
            ))}
          </div>

          {/* Full-Stack Datadog Surface */}
          <section aria-labelledby="datadog-stack-heading" className="mb-14">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px w-8 bg-tan-400 dark:bg-tan-400/70" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-tan-600 dark:text-tan-300">
                  OBSERVABILITY &amp; SECURITY SURFACE
                </p>
              </div>
              <h2
                id="datadog-stack-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-racing-900 dark:text-white"
              >
                Full-Stack Datadog &amp; Cloudflare Telemetry
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {datadogStack.map((item, idx) => (
                <FadeIn key={item.title} stagger={(idx % 3) as 0 | 1 | 2} className="flex">
                  <div
                    data-spotlight
                    className="surface-card surface-card-interactive overflow-clip rounded-xl border border-tan-200/90 dark:border-tan-400/20 bg-tan-50/55 dark:bg-racing-900/65 p-5 w-full hover:border-tan-400/80"
                  >
                    <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-tan-600 dark:text-tan-300 mb-2">
                      {item.eyebrow}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-racing-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-tan-900/80 dark:text-tan-100/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>

          {/* Footer CTA */}
          <div
            data-spotlight
            className="surface-dark surface-card-dark relative overflow-clip bg-luxury-grain rounded-2xl border border-racing-800 dark:border-tan-400/30 bg-racing-950 text-tan-50 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold text-white mb-1.5">
                Curious how CoreStory maps enterprise codebases?
              </h2>
              <p className="text-[15px] text-tan-100/80">
                Read the deep dive or reach out to walk through how this scales to multi-million-line
                repositories.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/writing/instrumenting-a-personal-site-like-production"
                className="px-5 py-2.5 rounded border border-tan-300/45 text-sm font-medium text-tan-50 hover:bg-tan-50 hover:text-racing-950 transition-colors"
              >
                Read Deep Dive
              </Link>
              <Link
                href="/#contact"
                className="px-5 py-2.5 rounded bg-tan-400 text-racing-950 text-sm font-semibold hover:bg-tan-300 transition-colors"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
