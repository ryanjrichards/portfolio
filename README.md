# ryanjrichards.com

Personal portfolio site for Ryan J. Richards — Enterprise Sales Engineer at Datadog.

## Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Auth:** Auth.js (NextAuth)
- **Database:** SQLite via `better-sqlite3`
- **Contact form:** Formspree
- **Deployment:** Vercel

## Features

- Sections: About, Experience, Skills, Certifications, Projects, Contact
- Resume page with print-to-PDF export and download tracking
- Page view analytics with geo enrichment (IP → city/region/country)
- Referrer/source capture on first visit
- Auth-protected admin dashboard with page view, top sources, and resume analytics
- Dark mode with `localStorage` persistence

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
AUTH_SECRET=
NEXTAUTH_URL=
AUTH_CREDENTIALS_PASSWORD=
```

## Project Structure

```
app/
  components/       # All page sections and UI components
  admin/            # Auth-protected analytics dashboard
  api/              # track-page, track-view, track-download, auth routes
  login/            # Login page
  resume/           # Printable resume page
backend/
  db.ts             # SQLite connection
  pageviews.ts      # Page view recording and stats
  downloads.ts      # Resume view/download recording and stats
  geo.ts            # IP geolocation
```
