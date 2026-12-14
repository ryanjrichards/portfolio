# ryanjrichards.io

Personal portfolio site for **Ryan J. Richards** — Enterprise Account Executive at CoreStory, live at [ryanjrichards.io](https://ryanjrichards.io).

## Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Typography:** Tailwind CSS v4 (`Newsreader` display serif + `Geist` sans) with a British Racing Green & Saddle Tan palette and `localStorage`-persisted light/dark mode
- **Living Intelligence Layer:** CoreStory v3 local knowledge graph exposed to coding agents via MCP (`.mcp.json`)
- **Observability & Code Security:** Datadog Browser RUM & Session Replay (`@datadog/browser-rum` v7) + Datadog Static Analysis / SAST (`code-security.datadog.yaml`)
- **Contact Form:** Formspree (with honeypot spam protection)
- **Hosting & Edge:** Self-hosted Docker container behind a reverse proxy and Cloudflare (SSL/TLS Full Strict, `www` → apex `301` redirect)

## Architecture

![ryanjrichards.io System Architecture](docs/architecture.svg)

*System architecture mapped from the CoreStory v3 knowledge graph and verified against source.*

## Living Intelligence & Observability

- **CoreStory Living Intelligence (`.mcp.json`, `.corestory/`):**
  - Indexes the repository into a persistent CoreStory v3 knowledge graph (mapping 42 files, 11 capabilities, 13 feature findings, 50 app/infra rules (216 total including lockfile), and 412 symbols in the latest snapshot) so developers and AI coding agents work from the same architecture and business-rule context without rediscovery.
  - Served over stdio MCP via [`corestory mcp`](.mcp.json) while keeping machine-local artifacts (`.corestory/`, `.cursor/`, `.agents/`) excluded in `.gitignore` and `.dockerignore`.
  - Initialize or refresh a local graph with:
    ```bash
    corestory init
    corestory ingest
    ```
- **Datadog Observability & SAST (`app/components/DatadogRum.tsx`, `code-security.datadog.yaml`):**
  - Lazy-loads `@datadog/browser-rum` v7 (`service: "portfolio"`) with 100% session & session replay sampling, `defaultPrivacyLevel: "mask-user-input"`, and tracking for user interactions, resources, and long tasks.
  - Captures `utm_source`, `utm_medium`, and `utm_campaign` query parameters into RUM global context (`setGlobalContextProperty`).
  - Uses declarative `[data-rum-action]` click delegation, custom `dd:rum-action` / `dd:rum-user` events, and `datadogRum.setUser(...)` identity attribution when the Contact form is submitted (`contact_form_submitted`).
  - Configures 7 Datadog SAST rulesets in [`code-security.datadog.yaml`](code-security.datadog.yaml) (`tsx-react`, `typescript-best-practices`, `typescript-browser-security`, `typescript-code-style`, `typescript-common-security`, `typescript-express`, `typescript-node-security`).

## What's on the site

- **Landing page (`/`):** Hero, About + CoreStory context benchmark, Experience timeline, 3-pillar Skills, 9 technical Certifications, Featured Insights, Peer Recommendations, and Contact form (honeypot spam protection + Datadog RUM user attribution)
- **Navigation & Theme (`app/components/Navbar.tsx`):** Reading scroll-progress bar, `40px` scroll elevation threshold, `IntersectionObserver` active-section highlighting, and `localStorage` / `prefers-color-scheme` dark mode
- **Printable Resume (`/resume`):** Full career summary, experience, education, certifications, and print-ready PDF export
- **Custom 404 Page (`app/not-found.tsx`):** Branded error page with Datadog RUM action tracking (`not_found_home`, `not_found_resume`)
- **SEO & Agent SEO:**
  - Schema.org `@graph` JSON-LD (`WebSite`, `ProfilePage`, `Person` with credentials, awards, and skills)
  - [`/llms.txt`](public/llms.txt) structured profile summary linked via `<link rel="alternate" type="text/markdown">`
  - AI-crawler-friendly `robots.txt` (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Googlebot`, `Bingbot`)
  - Dynamic `/icon`, `/opengraph-image`, `/manifest.webmanifest`, and `/sitemap.xml`
  - Hardened headers & redirects in [`next.config.ts`](next.config.ts) (`poweredByHeader: false`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, and a permanent redirect from `/projects/computer-vision` → `/`)

## Development

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start local dev server with Turbopack (`http://localhost:3000`)
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Build production static output

## CI/CD & Deployment

- **CI (`.github/workflows/ci.yml`):** Runs on every push and pull request to `main` using Node 22 (`npm ci` → `lint` → `typecheck` → `build`).
- **Deploy (`.github/workflows/deploy.yml`):** Triggers automatically after `CI` passes on `main` (or via manual `workflow_dispatch`) on a self-hosted runner, syncs clean project files (preserving `.env*` files), runs `docker compose up -d --build`, and prunes old images (`docker image prune -f`).

## Project Structure

```text
app/
  components/
    About.tsx            # Career arc + CoreStory context benchmark
    Certifications.tsx   # 9 technical certifications (GCP, AWS, Azure, HF MCP, Datadog)
    Contact.tsx          # Contact details, Formspree form, honeypot protection & RUM user attribution
    DatadogRum.tsx       # Lazy Datadog Browser RUM init, UTM context & custom action/user events
    Experience.tsx       # Career timeline (CoreStory, Datadog, Appen, Thentia, Lakeside)
    FadeIn.tsx           # Scroll-reveal animation wrapper
    Featured.tsx         # CoreStory video & article insights
    Footer.tsx           # Footer links including /resume
    Hero.tsx             # Above-the-fold intro & portrait
    Navbar.tsx           # Sticky nav, scroll progress, active section tracking & dark mode
    Recommendations.tsx  # LinkedIn colleague endorsements
    ScrollToTop.tsx      # Floating scroll-to-top button
    Skills.tsx           # 3-pillar capabilities grid
  resume/
    layout.tsx           # Resume page metadata
    page.tsx             # Printable resume + PDF export
  globals.css            # Tailwind v4 theme tokens (racing & tan)
  icon.tsx               # Dynamic favicon
  layout.tsx             # Root layout, fonts, metadata, JSON-LD, Datadog RUM
  manifest.ts            # Web app manifest
  not-found.tsx          # Custom branded 404 page with RUM tracking
  opengraph-image.tsx    # Dynamic OG card
  page.tsx               # Landing page composition
  robots.ts              # Search & AI crawler rules
  sitemap.ts             # XML sitemap (/, /resume, /llms.txt)
public/
  llms.txt               # Agent SEO summary
  profile.jpg            # Optimized 800x800 portrait
.github/
  workflows/
    ci.yml               # Lint, typecheck, build pipeline
    deploy.yml           # Self-hosted Docker deployment
docs/
  architecture.svg       # System architecture & CoreStory graph illustration
.mcp.json                # CoreStory stdio MCP server configuration
code-security.datadog.yaml  # Datadog SAST rulesets
Dockerfile               # Multi-stage Node 22 Alpine build
docker-compose.yml       # Container configuration
next.config.ts           # Security headers, redirects & Next.js config
```
