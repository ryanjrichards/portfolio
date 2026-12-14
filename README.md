# ryanjrichards.io

Personal portfolio site for **Ryan J. Richards** — Enterprise Account Executive at CoreStory, live at [ryanjrichards.io](https://ryanjrichards.io).

## Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Typography:** Tailwind CSS v4 (`Newsreader` display serif + `Geist` sans) with a British Racing Green & Saddle Tan palette and `localStorage`-persisted light/dark mode
- **Monitoring:** Datadog Browser RUM (`@datadog/browser-rum` v7)
- **Contact Form:** Formspree
- **Hosting & Edge:** Docker on Synology NAS (`3005:3000`) behind Synology DSM Reverse Proxy and Cloudflare (SSL/TLS Full Strict, `www` → apex `301` redirect)

## What's on the site

- **Landing page (`/`):** Hero, About + CoreStory benchmark, Experience timeline, 3-pillar Skills, 9 technical Certifications, Featured Insights, Peer Recommendations, and Contact form
- **Printable Resume (`/resume`):** Full career summary, experience, education, certifications, and print-ready PDF export
- **SEO & Agent SEO:**
  - Schema.org `@graph` JSON-LD (`WebSite`, `ProfilePage`, `Person` with credentials, awards, and skills)
  - [`/llms.txt`](public/llms.txt) structured profile summary linked via `<link rel="alternate" type="text/markdown">`
  - AI-crawler-friendly `robots.txt` (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Googlebot`, `Bingbot`)
  - Dynamic `/icon`, `/opengraph-image`, `/manifest.webmanifest`, and `/sitemap.xml`
  - Hardened security headers in `next.config.ts` (`poweredByHeader: false`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)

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
- **Synology Deploy (`.github/workflows/deploy.yml`):** Triggers automatically after `CI` passes on `main` (or via manual `workflow_dispatch`) on a self-hosted Synology runner, syncs clean project files to `/volume1/docker/portfolio`, and runs `docker compose up -d --build` (exposing port `3005:3000`).

## Project Structure

```text
app/
  components/
    About.tsx            # Career arc + CoreStory context benchmark
    Certifications.tsx   # 9 technical certifications (GCP, AWS, Azure, HF MCP, Datadog)
    Contact.tsx          # Contact details + Formspree form
    DatadogRum.tsx       # Client-side Datadog Browser RUM initialization
    Experience.tsx       # Career timeline (CoreStory, Datadog, Appen, Thentia, Lakeside)
    FadeIn.tsx           # Scroll-reveal animation wrapper
    Featured.tsx         # CoreStory video & article insights
    Footer.tsx           # Footer links including /resume
    Hero.tsx             # Above-the-fold intro & portrait
    Navbar.tsx           # Sticky nav with dark mode toggle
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
    deploy.yml           # Synology Docker deployment
Dockerfile               # Multi-stage Node 22 Alpine build
docker-compose.yml       # Container config (3005:3000)
next.config.ts           # Security headers & Next.js config
```
