# ryanjrichards.io

Personal portfolio site for Ryan J. Richards — Enterprise Sales Engineer at Datadog.

## Stack

**Frontend**
- Next.js 15 (App Router), TypeScript, Tailwind CSS
- Auth.js (NextAuth) for admin login
- Datadog Browser RUM for session replay and user analytics

**Backend**
- SQLite via `better-sqlite3` for page views, resume tracking, and visitor analytics
- Python (FastAPI + LangChain) for the "Ask Ryan" AI chatbot
- Datadog LLM Observability for AI trace monitoring (agentless mode)

**Infrastructure**
- Next.js app: Vercel
- AI agent: self-hosted
- CI: GitHub Actions (lint, typecheck, build, Python syntax check)

## Features

- Sections: About, Experience, Skills, Certifications, Projects, Contact
- "Ask Ryan" AI chatbot powered by Claude Haiku with input/output tracing via Datadog LLM Observability
- Rate limiting on the chat API (10 requests/min per IP)
- Resume page with print-to-PDF export and download tracking
- UTM parameter capture and referrer tracking on first visit
- Page view analytics with geo enrichment (IP → city/region/country)
- Auth-protected admin dashboard with page views, top sources, and resume analytics
- Datadog RUM ↔ LLM Observability session correlation
- Dark mode with `localStorage` persistence
- Computer Vision demo (TensorFlow.js, COCO-SSD, in-browser object detection)
- SEO: OpenGraph, Twitter cards, JSON-LD structured data, sitemap, web manifest

## Development

**Next.js app**
```bash
npm install
npm run dev
```

**AI agent** (separate terminal)
```bash
cd agent
python -m venv .venv
.venv/bin/pip install -r requirements.txt
npm run agent   # from project root
```

The agent runs on `http://localhost:8000`. The Next.js app proxies chat requests to it via `/api/chat`.

## Environment Variables

**Next.js (`/.env.local`)**
```env
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
ADMIN_EMAIL=
AGENT_URL=http://localhost:8000
```

**AI agent (`/agent/.env`)**
```env
ANTHROPIC_API_KEY=
DD_API_KEY=
DD_SITE=datadoghq.com
DD_LLMOBS_ML_APP=ask-ryan
DD_TRACE_ENABLED=false
```

## CI

GitHub Actions runs on every push and pull request to `main`:

| Job | Steps |
|-----|-------|
| `frontend` | Install → lint → typecheck → build |
| `agent` | Install Python deps → syntax check |

Add `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, and `ADMIN_EMAIL` as repository secrets for the build to succeed in CI.

## Project Structure

```
app/
  components/         # Page sections and UI (Hero, Experience, Chat, etc.)
  admin/              # Auth-protected analytics dashboard
  api/                # track-page, track-view, track-download, chat, auth routes
  login/              # Login page
  resume/             # Printable resume page
  projects/
    computer-vision/  # TensorFlow.js object detection demo
backend/
  db.ts               # SQLite connection
  pageviews.ts        # Page view recording and stats
  downloads.ts        # Resume view/download recording
  geo.ts              # IP geolocation
agent/
  main.py             # FastAPI app + LangChain agent + Datadog LLM Observability
  context.py          # Ryan's background used as the agent system prompt
  requirements.txt    # Python dependencies
.github/
  workflows/
    ci.yml            # CI pipeline
```
