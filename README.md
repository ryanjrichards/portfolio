# ryanjrichards.io

Personal portfolio site for Ryan J. Richards — Enterprise Account Executive at CoreStory.

## Stack

- Next.js 15 (App Router), TypeScript, Tailwind CSS
- Deployed via Docker on Synology (optional) or Vercel

## What's on the site

- Landing sections: About, Experience, Skills, Certifications, Projects, Contact
- Printable resume page with PDF export
- Computer Vision demo (TensorFlow.js, COCO-SSD)
- SEO: OpenGraph, Twitter cards, JSON-LD, sitemap, web manifest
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
  projects/
    computer-vision/  # TensorFlow.js object detection demo
.github/
  workflows/
    ci.yml            # CI pipeline
    deploy.yml        # Synology deploy
```
