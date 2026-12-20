# ryanjrichards.io

Personal portfolio site for **Ryan J. Richards** — Enterprise Account Executive at CoreStory, live at [ryanjrichards.io](https://ryanjrichards.io).

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Typography:** Tailwind CSS v4 (`Newsreader` display serif + `Geist` sans) with a British Racing Green & Saddle Tan palette and `localStorage`-persisted light/dark mode
- **Living Intelligence Layer:** CoreStory v3 local knowledge graph exposed to coding agents via MCP (`.mcp.json`)
- **Observability & Code Security:** Datadog APM, Next.js OpenTelemetry spans, AppSec/ASM & Runtime SCA (`dd-trace`), Browser RUM, Session Replay & Browser Logs (`@datadog/browser-rum` v7, `@datadog/browser-logs` v7) with RUM ↔ APM distributed tracing, Software Catalog (`service.datadog.yaml`), Error Tracking source maps, CI Visibility, post-deploy Deployment Events & Synthetics (`datadog-ci.json`), and Datadog Code Security v1.7 — SAST, SCA, IaC, and Secret Scanning (`code-security.datadog.yaml`)
- **Contact & Booking:** Formspree (with honeypot spam protection) plus a calendar booking link set in [`booking.ts`](app/lib/booking.ts)
- **Hosting & Edge:** Self-hosted Docker container (`node:24-slim`) behind a reverse proxy and Cloudflare (SSL/TLS Full Strict, `www` → apex `301` redirect) integrated with Datadog for edge analytics, cache/error/threat telemetry, and optional Logpush

## Architecture

![ryanjrichards.io System Architecture](docs/architecture.svg)

*System architecture mapped from the CoreStory v3 knowledge graph and verified against source.*

## Living Intelligence & Observability

- **CoreStory Living Intelligence (`.mcp.json`, `.corestory/`):**
  - Indexes the repository into a persistent CoreStory v3 knowledge graph (mapping **48 files, 6 capabilities, 23 feature findings, 304 extracted rules, 647 symbols, 299 call resolutions, and 5,555 total graph entities** in snapshot `01a27536-ba6d-7563-9a37-ceb57eed0df1`) so developers and AI coding agents work from the same architecture and business-rule context without rediscovery.
  - Served over stdio MCP via [`corestory mcp`](.mcp.json) while keeping machine-local artifacts (`.corestory/`, `.cursor/`, `.agents/`) excluded in `.gitignore` and `.dockerignore`.
  - Initialize or refresh a local graph with:
    ```bash
    corestory init
    corestory ingest
    ```
  - **CoreStory Graph Insights (verified against source):**
    - **6 Mapped Capabilities across 23 Feature Findings:** *Monitoring & Analytics* (`CI Pipeline Integration`, `Datadog RUM Integration`, `Log Retrieval`, `UTM Context Application`, `Synthetic Monitoring`), *UI & Display Management* (`Navbar Display`, `Popover Support`, `Top Layer Exit Support`, `Display Transition`, `Color Scheme Management`, `Fade In Animation`, `Scroll To Top`, `Home Page Display`, `Resume Display`), *Job & Deployment Management*, *Content & Export* (`OG Image Generation`, `PDF Export`), *User Experience & Recommendations*, and *Certification & Skills Management*.
    - **Hardened Header & CSP Contracts ([`next.config.ts`](next.config.ts)):** Enforces `frame-ancestors 'none'`, `base-uri 'none'`, `object-src 'none'`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Cross-Origin-Resource-Policy: same-origin` on HTML pages, and explicit CSP allowlists for Formspree (`form-action`/`connect-src`), Datadog RUM (`browser-intake-datadoghq.com` + `*.browser-intake-datadoghq.com`), YouTube thumbnails (`i.ytimg.com`), and privacy-enhanced YouTube embeds (`www.youtube-nocookie.com`), plus a permanent `/projects/computer-vision` → `/` redirect.
    - **Cross-Stage Source Map Lifecycle ([`next.config.ts`](next.config.ts) → [`Dockerfile`](Dockerfile) → [`ci.yml`](.github/workflows/ci.yml)):** `next.config.ts` emits browser source maps (`productionBrowserSourceMaps: true`). The Dockerfile's builder copies the bundles and maps into a `sourcemaps` stage, then strips `*.map` files from the image that ships. On pushes to `main`, CI exports that stage from the same build as the published image and uploads it to Datadog tagged with `github.sha`, so stack traces always match the deployed code.
    - **Privacy-First Telemetry & Silent Honeypot ([`DatadogRum.tsx`](app/components/DatadogRum.tsx), [`Contact.tsx`](app/components/Contact.tsx)):** Defers RUM/Logs initialization via `requestIdleCallback` with `defaultPrivacyLevel: "mask-user-input"`, asks visitors from the EU, EEA, UK and Switzerland for consent before loading anything (see *Analytics Consent* below), never attaches visitor identity to sessions, while `Contact.tsx` silently resets `_gotcha` honeypot triggers and emits a structured `dd:log` warning without forwarding spam to Formspree.
    - **Progressive-Enhancement UI Invariants ([`Navbar.tsx`](app/components/Navbar.tsx), [`globals.css`](app/globals.css), [`ScrollToTop.tsx`](app/components/ScrollToTop.tsx)):** Probes `transition-behavior: allow-discrete` and `overlay: auto` for native Popover API exits (bounded by a `400ms` settle timeout), pairs `scroll-target-group: auto` scrollspy with a `-40% 0px -50% 0px` `IntersectionObserver` fallback, migrates legacy `theme` storage into `color-scheme` (`light dark` default), sizes the contact textarea with `field-sizing: content` (`5lh`–`16lh`), and respects `prefers-reduced-motion`.
    - **Route-Scoped Entity SEO & Verified Credentials ([`layout.tsx`](app/layout.tsx), [`page.tsx`](app/page.tsx), [`resume/page.tsx`](app/resume/page.tsx), [`Certifications.tsx`](app/components/Certifications.tsx), [`robots.ts`](app/robots.ts), [`sitemap.ts`](app/sitemap.ts)):** Scopes `ProfilePage` to `/` and `WebPage` + `BreadcrumbList` to `/resume`, links bidirectional `sameAs` profiles (LinkedIn, GitHub, Credly, Hugging Face) and verified credential IDs/URLs across JSON-LD, interactive certification cards (`Verify Credential ↗`), and `llms.txt`/`llms-full.txt`, and pairs a `sitemap.xml` (every route carries a `<lastmod>` from git history via `npm run dates`; articles use their publish dates) with AI-crawler-friendly `robots.txt`.
- **Datadog Full-Stack Observability, AppSec & Edge Integration (`docker-compose.yml`, `app/components/DatadogRum.tsx`, `service.datadog.yaml`, `code-security.datadog.yaml`):**
  - **APM, Next.js OTel Spans, AppSec/ASM & Runtime SCA (`dd-trace`):** Runs on a glibc `node:24-slim` image executing `./node_modules/.bin/next start` with `NODE_OPTIONS=--import dd-trace/initialize.mjs` and `serverExternalPackages: ["dd-trace"]` in [`next.config.ts`](next.config.ts). Enables Unified Service Tagging (`DD_SERVICE=portfolio`, `DD_ENV=production`, `DD_VERSION`), Next.js OpenTelemetry spans (`DD_TRACE_OTEL_ENABLED=true`), Node.js runtime metrics (`DD_RUNTIME_METRICS_ENABLED=true`), log-trace correlation (`DD_LOGS_INJECTION=true`), 100% trace sampling (`DD_TRACE_SAMPLE_RATE=1`), Application Security Management (`DD_APPSEC_ENABLED=true`), Runtime SCA (`DD_APPSEC_SCA_ENABLED=true`), and Docker Autodiscovery labels (`com.datadoghq.ad.logs`, `com.datadoghq.tags.*`).
  - **RUM, Session Replay & RUM ↔ APM Distributed Tracing:** Lazy-loads `@datadog/browser-rum` v7 and `@datadog/browser-logs` v7 (`service: "portfolio"`, `site: "datadoghq.com"`, `version` injected dynamically via `NEXT_PUBLIC_APP_VERSION`, defaulting to `"1.0.0"`). Samples 100% of sessions and 20% of Session Replays (replay's full-page snapshot was the homepage's largest main-thread cost) with `defaultPrivacyLevel: "mask-user-input"`, tracks user interactions/resources/long tasks with `[data-rum-action]` click delegation and custom `dd:rum-action` events, and configures `allowedTracingUrls` for `https://ryanjrichards.io` (plus `window.location.origin` in dev when enabled) with `propagatorTypes: ["tracecontext", "datadog"]` to correlate frontend sessions directly to backend APM traces.
  - **Browser Logs:** 100% session sample rate with `forwardErrorsToLogs: true`, `forwardConsoleLogs: ["error", "warn"]`, and a `dd:log` custom event listener used by [`Contact.tsx`](app/components/Contact.tsx) to emit structured logs (honeypot triggers, submission status, network errors) with no PII.
  - **Shared Context & Attribution:** Captures `utm_source`, `utm_medium`, and `utm_campaign` query parameters (`setGlobalContextProperty`) across both RUM and Browser Logs. `storeContextsAcrossPages` keeps context in local storage; the `utm_*` keys are reset on each page load, so a campaign tags only the visit it brought.
  - **Visitor identity:** after a successful contact form send, [`Contact.tsx`](app/components/Contact.tsx) dispatches `dd:identify` and RUM and Logs call `setUser({ id, name, email, identified_at })`, where `id` is the SHA-256 of the lowercased email. The stored identity is dropped after 90 days so a shared computer does not keep attributing visits to one person. Only with analytics consent: EU/EEA/UK/CH visitors are identified only after they allow analytics, and withdrawing consent calls `clearUser()` and removes the stored `_dd_c_*` context and the `_dd_s` cookie (anonymous visitor ID). The message text is never sent to Datadog. The anonymous `usr.anonymous_id` links the identified session to the same browser's earlier visits. End-to-end tests cover identification, persistence across pages, opt-out, and EU visitors before and after consent.
  - **Analytics Consent ([`consent.ts`](app/lib/consent.ts), [`ConsentBanner.tsx`](app/components/ConsentBanner.tsx), [`/api/geo`](app/api/geo/route.ts)):** `/api/geo` returns Cloudflare's `CF-IPCountry`; visitors from the EU, EEA, UK or Switzerland (or, when the country is unknown, a European time zone) see a non-blocking banner, and RUM and Logs do not load until they allow it (`trackingConsent: "granted"`). Withdrawing consent calls `setTrackingConsent("not-granted")`. Other visitors are measured by default and can opt out on [`/privacy`](app/privacy/page.tsx). The choice is stored in `localStorage` (`analytics-consent`). If Cloudflare caching is ever extended to HTML, keep `/api/*` uncached.
  - **CSP Violation Reports:** Production responses send `Reporting-Endpoints` plus `report-to` / `report-uri` directives so browsers report Content-Security-Policy violations to Datadog Log Management (`source:csp-report`, tagged `service:portfolio`, `env:production`, `version:<sha>`), authenticated with the public RUM client token.
  - **Software Catalog (`service.datadog.yaml`):** Repo-native Software Catalog v3 (`apiVersion: v3`, `kind: service`) definition uniting `service:portfolio` ownership, docs, RUM appId (`f64eea10-d872-4f64-a263-a07392cf97b9`), APM + AppSec/SCA, Logs, Synthetics, CI Visibility, Code Security, and Cloudflare edge links.
  - **Error Tracking Source Maps:** [`next.config.ts`](next.config.ts) enables `productionBrowserSourceMaps: true`; CI uploads the maps from the published image's own build with `--release-version` matching `NEXT_PUBLIC_APP_VERSION`, and the shipped image contains no `*.map` files.
  - **Code Security v1.7 (`code-security.datadog.yaml`):** Configures Datadog SAST (7 TypeScript/React rulesets excluding `.next/**`, `node_modules/**`, `public/**`), SCA (excluding `.next/**`, `out/**`, `coverage/**`), IaC (`Dockerfile`, `docker-compose.yml`, `.github/workflows/**`), and Secret Scanning (`use-gitignore: true`, `ignore-generated-files: true`, excluding `package-lock.json` and `docs/**`).
  - **Cloudflare Edge Integration:** Connects Cloudflare zone/account analytics to Datadog for edge traffic, cache hit ratio, 4xx/5xx error spikes, and WAF/bot threat telemetry (with optional Cloudflare Logpush → Datadog Cloudflare log pipeline).
  - See [`docs/datadog-setup.md`](docs/datadog-setup.md) for the complete GitHub secrets, Datadog GitHub App, Synology APM Agent, Software Catalog, Deployment Events, Cloudflare integration, and Synthetic test setup checklist.

## What's on the site

- **Landing page (`/`):** Hero, About + CoreStory context benchmark, Experience timeline, Featured Insights + Original Writing preview, Peer Recommendations, native exclusive FAQ accordion (`<details name="faq">`), and Contact form (honeypot spam protection, calendar booking link, and Datadog RUM attribution). Kept to what a first-time visitor needs; detail pages below hold the rest so the homepage stays at 90+ Lighthouse mobile performance.
- **Enterprise Use Cases (`/use-cases`):** Four engagement patterns (legacy modernization, AI coding at scale, M&A handovers, business rules to tests) as Problem → Approach → Outcome cards. Each outcome cites a labeled figure (customer-reported, CoreStory benchmark, or measured on this site's public repo) with its source, plus the related article and post. The rules-to-tests card is a worked example: CoreStory's local playbooks run on this site's privacy code (see `tests/unit/privacy.test.ts` and `tests/e2e/privacy.spec.ts`)
- **MCP Evaluation Checklist (`/mcp-evaluation-checklist`):** Ungated, printable one-page checklist for evaluating code-intelligence MCP servers (`HowTo` JSON-LD), offered as the low-friction alternative to booking a call
- **Expertise & Certifications (`/certifications`):** Core expertise summary and 10 verified certifications with a domain filter and credential links
- **About (`/about`):** Leads with who Ryan is: portrait (eager-loaded), a two-sentence intro, a short career arc, and three "How I work" principles, each linked to a post or page that backs it ([`about.ts`](app/lib/about.ts)). Then the places he has lived (US, UK, Malaysia, China, Singapore) plus the move planned next, on three pre-rendered regional maps where each pin is labelled with its city (no numbers or implied order; US states by two-letter code) and each map's `aria-label` names every place; a Community section (HOA treasurer, school initiative); his cars and motorcycles, grouped into Current and Previously, with matching three-line captions; and one closing call to action (Start a conversation → /contact, plus a quieter link to /writing and the press kit). Has its own share image (`app/about/opengraph-image.tsx`).
- **Contact (`/contact`):** The contact form, email, and calendar booking link on their own page (`ContactPage` JSON-LD), so the navbar's Contact button works the same from every page. The homepage keeps the same section at the end. Also holds the press kit (`#press-kit`): a downloadable headshot and a copy-ready two-sentence bio, both from [`press.ts`](app/lib/press.ts).
- **Navigation & Theme (`app/components/Navbar.tsx`, `app/components/ThemeToggle.tsx`):** Primary links go to pages, never homepage anchors, so they behave the same everywhere: Use Cases, Writing, Resume, About, and a Contact button. Certifications, Architecture and the checklist are linked from the footer. The current page is marked with `aria-current="page"`. Includes a reading scroll-progress bar, a `40px` scroll elevation threshold, a native-popover mobile menu, and `localStorage` / `prefers-color-scheme` dark mode synced via `<meta name="color-scheme">`
- **System Architecture (`/architecture`):** Public showcase featuring the interactive zoomable CoreStory-mapped architecture diagram, 100×4 Lighthouse + 3/3 Agentic Browsing metrics, and full-stack Datadog + Cloudflare telemetry breakdown
- **Writing & Field Notes (`/writing`, `/writing/[slug]`, `/writing/[slug]/md`, `/feed.xml`):** Long-form essays with `Article` JSON-LD, standalone Markdown endpoints for AI agents, and an RSS 2.0 feed. A Published Elsewhere list holds articles written for Appen, with co-authors linked to their LinkedIn profiles (`sameAs` in JSON-LD) and the arXiv paper that cites one; each external article has one JSON-LD node, referenced by `@id`
- **Printable Resume (`/resume`):** Summary, a metrics strip, experience with roles grouped under each employer ([`resume.ts`](app/lib/resume.ts)), community roles, education, verified certifications, theme toggle, and print-ready PDF export (logos load eagerly so they print)
- **Section links (`app/components/SectionLink.tsx`, `app/lib/anchors.ts`):** Headings on posts, /use-cases, /about, the checklist and /privacy have stable `#ids` made from the heading text (posts can pin one with `anchor` before a heading is renamed). A "#" beside each heading, shown on hover and focus and always on touch screens, links to the section and copies the full URL. Sections scroll clear of the sticky navbar.
- **Custom 404 Page (`app/not-found.tsx`):** Branded error page with Datadog RUM action tracking (`not_found_home`, `not_found_resume`)
- **SEO & Agent SEO:**
  - Route-scoped Schema.org JSON-LD (`WebSite`, `ProfilePage`, `WebPage`, `CollectionPage`, `Article`, `FAQPage`, `BreadcrumbList`, and `Person` with `sameAs` profiles and verified `hasCredential` URLs/IDs)
  - [`/llms.txt`](public/llms.txt), [`/llms-full.txt`](public/llms-full.txt), per-article `/writing/<slug>/md`, and `/feed.xml` linked via `<link rel="alternate">`
  - Experimental **WebMCP** support (`app/components/Contact.tsx` declarative form without `toolautosubmit` + `app/components/WebMcpTools.tsx` read-only tools via `use-webmcp-tool`)
  - AI-crawler-friendly `robots.txt` (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Googlebot`, `Bingbot`)
  - Dynamic `/icon`, `/apple-icon`, `/opengraph-image`, per-article `/writing/[slug]/opengraph-image`, a share card for each hub page (`/resume`, `/use-cases`, `/architecture`, `/mcp-evaluation-checklist`, `/writing`, `/contact`, `/certifications`, `/about`) built with [`og-card.tsx`](app/lib/og-card.tsx), `/manifest.webmanifest`, and `/sitemap.xml`
  - Hardened headers, `/.well-known/security.txt`, and redirects in [`next.config.ts`](next.config.ts) (`poweredByHeader: false`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Resource-Policy: same-origin` on pages, CSP violation reporting to Datadog, and a permanent redirect from `/projects/computer-vision` → `/`)

## Development

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start local dev server with Turbopack (`http://localhost:3000`)
- `npm run lint` — Run ESLint
- `npm run dates` — Recompute each route's last-modified date in `app/lib/page-dates.json` from git history (the page and the app files it imports, excluding sitewide chrome) after changing page content; `--check` fails if it is stale, and a unit test runs that check
- `npm run maps` — Regenerate `app/lib/map-data.json` (the /about maps) after changing places in `app/lib/interests.ts`; uses the `d3-geo`, `topojson-client`, `us-atlas` and `world-atlas` dev dependencies, so nothing map-related ships to the browser
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Build production static output
- `npm test` — Run unit tests (Vitest)
- `npm run test:e2e` — Run end-to-end, consent, contact-form and axe WCAG 2.2 AA tests (Playwright) against the production build; run `npm run build` first, and `npx playwright install chromium` once

## CI/CD & Deployment

- **CI (`.github/workflows/ci.yml`):** Runs on every push and pull request to `main` with the Node version in [`.nvmrc`](.nvmrc) (24). Jobs run in parallel, each with a time limit, and cache Next.js's build output (`.next/cache`). **Frontend:** `npm ci` → `lint` → `typecheck` → unit tests → `build` → Playwright end-to-end and accessibility tests (desktop and mobile, light and dark), uploading the report as a `test-reports` artifact. **Lighthouse** (pull requests only): builds and runs Lighthouse CI three times per page ([`lighthouserc.json`](lighthouserc.json): accessibility ≥ 95, best practices and SEO ≥ 90 fail the build, performance < 90 warns), uploading `lighthouse-reports`. `main` only accepts up-to-date branches, so a pull request's audit already covers what lands there; production is audited again after each deploy by the Datadog Synthetic Lighthouse test. Every test blocks Datadog and Formspree requests, so CI never sends data to production. **Docker image:** builds the production image for `linux/amd64`; on pushes to `main` it publishes `ghcr.io/ryanjrichards/portfolio:<sha>` and uploads that build's source maps to Datadog. The workflow token is read-only except for the image job's `packages: write`. When `DATADOG_API_KEY` is set, the pipeline and job are tagged in Datadog CI Visibility.
- **Deploy (`.github/workflows/deploy.yml`):** Runs on the self-hosted Synology runner after `CI` passes for a push to `main` in this repository, through the `production` environment, which only accepts `main`. Fork pull requests never deploy. It pulls the exact image CI built and tested (`ghcr.io/ryanjrichards/portfolio:<sha>`), starts it with [`docker-compose.yml`](docker-compose.yml), and waits up to 90 seconds for the container's health check. If the new container is not healthy, it starts the previous image again and fails the run. It keeps a week of images on the NAS, purges the Cloudflare cache once the release is healthy ([`docs/cloudflare-setup.md`](docs/cloudflare-setup.md)), and emits a **Datadog Deployment Event** when `DATADOG_API_KEY` is set. A post-deploy `synthetics` job tags the release and runs the Datadog Synthetic tests tagged `service:portfolio`, including the desktop and mobile Lighthouse test. **Rollback:** run the workflow manually from `main` with the full SHA of an earlier commit.

## Project Structure

```text
app/
  about/
    page.tsx             # /about places lived, cars & motorcycles
  architecture/
    page.tsx             # /architecture system showcase
  certifications/
    page.tsx             # /certifications expertise & credentials
  contact/
    page.tsx             # /contact form, email, booking link & press kit
  components/
    About.tsx            # Career arc, CoreStory benchmark & links to /use-cases and /about
    AboutContent.tsx     # /about content: intro, career arc, principles, places, community, vehicles & CTA
    PressKit.tsx         # Headshot download and copy-ready bio on /contact
    PlacesMap.tsx        # /about regional SVG maps with city-labelled pins (data from scripts/build-maps.mjs)
    Certifications.tsx   # /certifications content: expertise + 10 certifications with domain filter & credential links
    BrandLogo.tsx        # Company and issuer logos (eager option for print)
    ConsentBanner.tsx    # Analytics consent banner for EU/EEA/UK/CH visitors
    ConsentSettingsButton.tsx  # Change-your-choice control on /privacy
    Contact.tsx          # Contact details, Formspree form & booking link (homepage section and /contact page)
    DatadogRum.tsx       # Consent-gated Datadog Browser RUM & Logs init, RUM ↔ APM tracing, UTM & custom events
    Experience.tsx       # Career timeline (CoreStory, Datadog, Appen, Thentia, Lakeside)
    FadeIn.tsx           # Scroll-reveal animation wrapper
    Faq.tsx              # Exclusive <details name="faq"> accordion + FAQPage JSON-LD
    Featured.tsx         # CoreStory video & article insights + Original Writing preview
    Footer.tsx           # Footer links to every page, social profiles & /privacy
    Hero.tsx             # Above-the-fold intro & portrait
    Navbar.tsx           # Sticky nav of page links, scroll progress, current-page state & mobile popover
    Recommendations.tsx  # LinkedIn colleague endorsements
    SectionLink.tsx      # "#" copy-link control beside linkable headings
    ScrollToTop.tsx      # Floating scroll-to-top button
    ThemeToggle.tsx      # Shared Light/Dark <meta name="color-scheme"> switcher
    WebMcpTools.tsx      # Read-only browser WebMCP tools via use-webmcp-tool
  feed.xml/
    route.ts             # Static RSS 2.0 feed for /writing
  api/
    geo/route.ts         # Visitor country from CF-IPCountry (uncached) for the consent check
    health/route.ts      # Liveness endpoint for the Docker HEALTHCHECK
  lib/
    anchors.ts           # Heading text to section #ids
    about.ts             # /about intro, career arc and principles
    booking.ts           # Calendar booking link (the only place it is set)
    certifications.ts    # Shared verified certification metadata
    checklist.ts         # MCP evaluation checklist items
    location.ts          # Current and next location labels (used in bio, schema and resume)
    og-card.tsx          # Shared share-card layout for hub pages
    page-dates.json      # Generated by `npm run dates`: per-route last-modified dates for the sitemap
    press.ts             # Press bio and headshot
    resume.ts            # Resume summary and experience
    resume-highlights.ts # Resume metrics strip
    interests.ts         # Places lived (with coordinates), community roles and vehicles for /about
    map-data.json        # Generated by `npm run maps`: map outlines and pin positions for /about
    use-cases.ts         # Enterprise engagement scenarios for /use-cases
    consent.ts           # Consent region, stored choice & consent events
    datadog.ts           # Public Datadog browser settings & CSP report endpoint
    writing.ts           # Original articles data & Markdown serializer
  resume/
    layout.tsx           # Resume page metadata
    page.tsx             # Printable resume + PDF export
  writing/
    [slug]/
      md/
        route.ts         # Static text/markdown endpoint per article
      opengraph-image.tsx  # Dynamic per-article 1200x630 OG card
      page.tsx           # Individual article page + Article JSON-LD
    page.tsx             # Writing index + CollectionPage JSON-LD
  globals.css            # Tailwind v4 theme tokens (racing & tan)
  apple-icon.tsx         # Dynamic Apple touch icon (180x180)
  icon.tsx               # Dynamic favicon (96x96)
  layout.tsx             # Root layout, fonts, metadata, JSON-LD, Datadog RUM
  manifest.ts            # Web app manifest
  mcp-evaluation-checklist/
    page.tsx             # Printable MCP evaluation checklist + HowTo JSON-LD
  not-found.tsx          # Custom branded 404 page with RUM tracking
  opengraph-image.tsx    # Dynamic OG card
  page.tsx               # Landing page composition
  privacy/
    page.tsx             # Privacy notice & analytics choice
  use-cases/
    page.tsx             # /use-cases enterprise engagement patterns
  robots.ts              # Search & AI crawler rules
  sitemap.ts             # XML sitemap of every page and article
public/
  .well-known/
    security.txt         # RFC 9116 security contact file
  architecture.svg       # System architecture diagram served on /architecture
  llms.txt               # Agent SEO summary
  llms-full.txt          # Full Agent SEO profile & resume
  profile.jpg            # Optimized 800x800 portrait
.github/
  dependabot.yml         # Weekly grouped npm, GitHub Actions & Docker updates
  workflows/
    ci.yml               # Lint, typecheck, unit/E2E/a11y tests, Lighthouse CI (PRs), Docker image to GHCR & source maps
    deploy.yml           # Pull CI's image, health-gated switch with rollback, Cloudflare purge, Deployment Event & Synthetics
scripts/
  build-maps.mjs         # Pre-renders the /about maps into app/lib/map-data.json
  page-dates.mjs         # Per-route last-modified dates from git history
docs/
  architecture.svg       # System architecture & CoreStory graph illustration
  cloudflare-setup.md    # Edge caching rule & deploy purge secrets
  datadog-setup.md       # Datadog APM/AppSec, Catalog, Deploy Events, Cloudflare & Synthetics checklist
.mcp.json                # CoreStory stdio MCP server configuration
code-security.datadog.yaml  # Datadog Code Security v1.7 (SAST, SCA, IaC, Secrets)
datadog-ci.json          # Datadog Synthetics CI runner configuration
service.datadog.yaml     # Datadog Software Catalog definition for service:portfolio
lighthouserc.json        # Lighthouse CI pages, budgets & blocked third-party hosts
playwright.config.ts     # Playwright E2E config (desktop + mobile, reduced motion)
vitest.config.mts        # Vitest unit test config
tests/
  unit/                  # Consent, identity, SEO/JSON-LD, llms.txt & sitemap, resume, press, buyer content & /about data
  e2e/                   # Consent flow, contact form & press kit, navigation, buyer content, /about, page health & axe WCAG checks
Dockerfile               # Multi-stage Node 24 Slim build: exports source maps for CI, ships without *.map files, runs next start as non-root `node` with a HEALTHCHECK
docker-compose.yml       # Container config, dd-trace APM/AppSec/SCA env vars & Autodiscovery labels
next.config.ts           # Security headers, redirects, serverExternalPackages, source maps & Next.js config
```
