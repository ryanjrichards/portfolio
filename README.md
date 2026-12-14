# ryanjrichards.io

Personal portfolio site for Ryan J. Richards — Enterprise Account Executive at CoreStory.

## Stack

- Next.js 15 (App Router), TypeScript, Tailwind CSS
- Deployed via Docker on Synology (optional) or Vercel

## What's on the site

- Landing sections: About, Experience, Skills, Certifications, Contact
- Printable resume page (`/resume`) with PDF export
- SEO & Agent SEO: OpenGraph, Twitter cards, Schema.org `@graph` JSON-LD, `/llms.txt`, AI-crawler-friendly `robots.txt`, sitemap, web manifest
- Dark mode with `localStorage` persistence

## Development

```bash
npm install
npm run dev
```

## CI

GitHub Actions runs on every push and pull request to `main`: lint → typecheck → build.

## Project Structure

```
app/
  components/         # Page sections and UI
  resume/             # Printable resume page
public/
  llms.txt            # Agent SEO profile summary
.github/
  workflows/
    ci.yml            # CI pipeline
    deploy.yml        # Synology deploy
```
