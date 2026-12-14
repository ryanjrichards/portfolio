# Datadog Setup Checklist

Out-of-repo configuration required in GitHub and the Datadog UI (`datadoghq.com`) to activate CI Visibility, Error Tracking source maps, Code Security hosted scanning, and post-deploy Synthetic tests for `service:portfolio`.

---

## 1. GitHub Actions Repository Secrets

Configure these under **GitHub → Settings → Secrets and variables → Actions → Repository secrets**.

> All Datadog steps in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) and [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) are guarded by step-level `if:` checks on env vars mapped from the secrets (`env.DATADOG_API_KEY != ''` / `env.DATADOG_APP_KEY != ''`), so **workflows stay green when secrets are unset**.

| Secret | Where Used | What It Enables |
| --- | --- | --- |
| `DATADOG_API_KEY` | `ci.yml`, `deploy.yml` | Installs `datadog-ci`, tags CI/deploy pipelines & jobs (`service:portfolio`, `env:ci` / `env:production`, `release.version`), and uploads `.next/static` source maps on `main` pushes for Datadog Error Tracking. |
| `DATADOG_APP_KEY` | `deploy.yml` | Pairs with `DATADOG_API_KEY` to run `DataDog/synthetics-ci-github-action@v4.1.1` post-deploy using [`datadog-ci.json`](../datadog-ci.json) (`test-search-query: 'service:portfolio'`). |

---

## 2. Datadog GitHub App Integration

Install and configure the **Datadog GitHub App** (**Datadog → Integrations → GitHub**) with access to this repository:

- [ ] **CI Visibility:** Enable GitHub Actions visibility so workflow runs, jobs (`DD_GITHUB_JOB_NAME`), and custom `datadog-ci tag` metadata appear in **CI Visibility → Pipelines**.
- [ ] **Code Security (Hosted Scanning):** Enable Datadog-hosted scanning for **SAST**, **SCA**, **IaC**, and **Secret Scanning** using [`code-security.datadog.yaml`](../code-security.datadog.yaml) (`schema-version: v1.7`).
- [ ] **Source Code Integration:** Grant repository read access so Datadog Error Tracking (paired with `fetch-depth: 0` git metadata in `datadog-ci sourcemaps upload`) and Code Security findings link directly to exact source files and line numbers.

---

## 3. Recommended Datadog Synthetic Tests

Create the following Synthetic tests in **Datadog → UX Monitoring → Synthetic Tests** and tag every test with **`service:portfolio`**. The `synthetics` job in [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) automatically picks up and runs all tests matching `service:portfolio` after each deployment.

### API & SSL Tests

- [ ] **Apex Landing & Security Headers (`https://ryanjrichards.io`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io` → status `200 OK`, response time threshold, and assert security headers from [`next.config.ts`](../next.config.ts):
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: SAMEORIGIN`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy` header present
  - **SSL test:** Verify TLS certificate validity for `ryanjrichards.io` (e.g., valid chain and expiry > 14 days).
- [ ] **Resume Page (`https://ryanjrichards.io/resume`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io/resume` → status `200 OK` and expected text in body.
- [ ] **Agent SEO Summary (`https://ryanjrichards.io/llms.txt`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io/llms.txt` → status `200 OK` and non-empty markdown/text body.
- [ ] **Sitemap (`https://ryanjrichards.io/sitemap.xml`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io/sitemap.xml` → status `200 OK` and valid XML containing `/resume` and `/llms.txt`.
- [ ] **Canonical `www` → Apex Redirect (`https://www.ryanjrichards.io`)**
  - **API / HTTP test:** `GET https://www.ryanjrichards.io` (with **Follow redirects** disabled) → status `301` and `Location` header pointing to `https://ryanjrichards.io/`.

### Browser Test

- [ ] **Core User Journey (`https://ryanjrichards.io`)**
  - **Landing render:** Load `https://ryanjrichards.io` and assert hero heading and primary sections render cleanly.
  - **Dark mode toggle:** Click the theme toggle in the navbar and assert the theme switches and persists.
  - **Resume navigation:** Click the `/resume` link (navbar or footer) and assert `/resume` loads with career summary content.
