# Datadog Setup Checklist

Out-of-repo configuration required in GitHub, Synology, Cloudflare, and the Datadog UI (`datadoghq.com`) to activate full-stack observability and security for `service:portfolio`: APM, AppSec/ASM & Runtime SCA (`dd-trace`), RUM-to-APM distributed tracing, Software Catalog, CI Visibility, Error Tracking source maps, Code Security hosted scanning, post-deploy Deployment Events, Cloudflare edge telemetry, and Synthetic tests.

---

## 1. GitHub Actions Repository Secrets

Configure these under **GitHub → Settings → Secrets and variables → Actions → Repository secrets**.

> All Datadog steps in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) and [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) are guarded by step-level `if:` checks on env vars mapped from the secrets (`env.DATADOG_API_KEY != ''` / `env.DATADOG_APP_KEY != ''`), so **workflows stay green when secrets are unset**.

| Secret | Where Used | What It Enables |
| --- | --- | --- |
| `DATADOG_API_KEY` | `ci.yml`, `deploy.yml` | Installs `datadog-ci`, tags CI/deploy pipelines & jobs (`service:portfolio`, `env:ci` / `env:production`, `release.version`), uploads `.next/static` source maps on `main` pushes for Datadog Error Tracking, and emits a **Deployment Event** immediately after `docker compose up -d --build`. |
| `DATADOG_APP_KEY` | `deploy.yml` | Pairs with `DATADOG_API_KEY` to run `DataDog/synthetics-ci-github-action@v4.1.1` post-deploy using [`datadog-ci.json`](../datadog-ci.json) (`test-search-query: 'service:portfolio'`). |

---

## 2. Datadog GitHub App Integration

Install and configure the **Datadog GitHub App** (**Datadog → Integrations → GitHub**) with access to this repository:

- [ ] **CI Visibility:** Enable GitHub Actions visibility so workflow runs, jobs (`DD_GITHUB_JOB_NAME`), and custom `datadog-ci tag` metadata appear in **CI Visibility → Pipelines**.
- [ ] **Code Security (Hosted Scanning):** Enable Datadog-hosted scanning for **SAST**, **SCA**, **IaC**, and **Secret Scanning** using [`code-security.datadog.yaml`](../code-security.datadog.yaml) (`schema-version: v1.7`).
- [ ] **Source Code Integration:** Grant repository read access so Datadog Error Tracking, APM stack traces, and Code Security findings link directly to exact source files and line numbers. Browser errors get git metadata from `datadog-ci sourcemaps upload` (run in a full `fetch-depth: 0` checkout). The server gets `DD_GIT_COMMIT_SHA` and `DD_GIT_REPOSITORY_URL` from the deploy workflow through [`docker-compose.yml`](../docker-compose.yml), because `.git` is not copied to the NAS; dd-trace adds them to every span as `git.commit.sha` and `git.repository_url`. Confirm both at [Source Code setup](https://app.datadoghq.com/source-code/setup/apm).
- [ ] **Software Catalog Auto-Discovery:** Repository read access allows Datadog to ingest [`service.datadog.yaml`](../service.datadog.yaml) automatically on pushes to `main`.

---

## 3. APM, AppSec/ASM & Runtime SCA (`dd-trace`) + RUM-to-APM Correlation

### Container Runtime Instrumentation

The production container is pre-configured across [`Dockerfile`](../Dockerfile), [`next.config.ts`](../next.config.ts), and [`docker-compose.yml`](../docker-compose.yml):

- **Base image & entrypoint (`Dockerfile`):** Uses `node:24-slim` (glibc) so `@datadog/native-metrics`, `@datadog/native-appsec`, and runtime SCA native bindings install and load cleanly, and launches `./node_modules/.bin/next start` directly so `NODE_OPTIONS` instruments Next.js (not an `npm` wrapper) and `SIGTERM` propagates cleanly.
- **Next.js bundler config (`next.config.ts`):** Sets `serverExternalPackages: ["dd-trace"]` so Next.js 16 / Turbopack leaves `dd-trace` and its native modules external.
- **Tracer preload & Unified Service Tagging (`docker-compose.yml`):**
  - `NODE_OPTIONS=--import dd-trace/initialize.mjs`
  - `DD_SERVICE=portfolio`, `DD_ENV=production`, `DD_VERSION=${NEXT_PUBLIC_APP_VERSION:-1.0.0}`, `DD_SITE=datadoghq.com`
- **APM, OpenTelemetry & Runtime Signals:**
  - `DD_TRACE_OTEL_ENABLED=true` — captures Next.js built-in OpenTelemetry spans via `dd-trace`.
  - `DD_RUNTIME_METRICS_ENABLED=true` — emits Node.js event loop, GC, and heap metrics.
  - `DD_LOGS_INJECTION=true` — injects `dd.trace_id` and `dd.span_id` into server logs written with the pino logger in [`app/lib/logger.ts`](../app/lib/logger.ts) (JSON to stdout). It does not touch `console.*` or Next.js's own output, and only works while `pino` stays in `serverExternalPackages`. [`instrumentation.ts`](../instrumentation.ts) logs every server error through it (`onRequestError`), so each error log links to its APM trace.
  - `DD_TRACE_SAMPLE_RATE=1` — 100% trace ingestion for low-volume personal portfolio traffic.
- **AppSec / ASM & Runtime SCA:**
  - `DD_APPSEC_ENABLED=true` — in-app WAF, threat detection, and exploit monitoring.
  - `DD_APPSEC_SCA_ENABLED=true` — runtime Software Composition Analysis (tracks loaded npm dependencies and flags vulnerable libraries in production).
- **Docker Autodiscovery Labels:** Sets `com.datadoghq.tags.service`, `com.datadoghq.tags.env`, `com.datadoghq.tags.version`, and `com.datadoghq.ad.logs: '[{"source":"nodejs","service":"portfolio"}]'` for automatic Datadog Agent container log parsing and Unified Service Tagging.

### Synology Host Datadog Agent & `.env` Overrides

[`docker-compose.yml`](../docker-compose.yml) adds `extra_hosts: ["host.docker.internal:host-gateway"]` and defaults trace transport to `DD_AGENT_HOST=${DD_AGENT_HOST:-host.docker.internal}` and `DD_TRACE_AGENT_PORT=${DD_TRACE_AGENT_PORT:-8126}` so `docker compose up -d --build` succeeds even before a custom Docker network exists.

- [ ] **Optional `/volume1/docker/portfolio/.env` overrides (preserved across deploys by `deploy.yml`):**
  ```dotenv
  # Override if host.docker.internal is blocked or the Datadog Agent runs on a specific LAN/bridge IP
  DD_AGENT_HOST=host.docker.internal
  DD_TRACE_AGENT_PORT=8126
  ```
- [ ] **Synology host-level Datadog Agent container configuration:**
  - Enable APM non-local traffic on the Datadog Agent (`DD_APM_ENABLED=true`, `DD_APM_NON_LOCAL_TRAFFIC=true`) and expose `8126/tcp` so the `ryanjrichards-portfolio-web` container can send traces over the Docker host gateway.
  - Enable DogStatsD non-local traffic (`DD_DOGSTATSD_NON_LOCAL_TRAFFIC=true`, port `8125/udp`) to collect `DD_RUNTIME_METRICS_ENABLED=true` Node.js runtime metrics.
  - Enable container log collection (`DD_LOGS_ENABLED=true`, `DD_LOGS_CONFIG_CONTAINER_COLLECT_ALL=true` or label-based Autodiscovery with `/var/run/docker.sock:ro` mounted) so `com.datadoghq.ad.logs` tails and tags `portfolio` container stdout/stderr logs.
  - If Synology DSM Firewall is active, allow the Docker bridge subnet (e.g., `172.16.0.0/12`) to reach host ports `8126/tcp` and `8125/udp`.
- [ ] **Verify in Datadog UI:** Confirm traces appear under **APM → Services → `portfolio`**, runtime libraries and signals appear under **Security → Application Security**, and container logs carry correlated `trace_id` links.

### RUM-to-APM Distributed Trace Correlation

[`app/components/DatadogRum.tsx`](../app/components/DatadogRum.tsx) configures `allowedTracingUrls` in `datadogRum.init(...)` matching `https://ryanjrichards.io` (and `window.location.origin` in non-production when `NEXT_PUBLIC_DD_ENABLE_DEV=true`) with `propagatorTypes: ["tracecontext", "datadog"]`.

- **Why dual propagation (`tracecontext` + `datadog`):** Injecting both W3C Trace Context (`traceparent`, `tracestate`) and Datadog (`x-datadog-*`) headers ensures trace context survives Cloudflare's edge and Synology's Nginx reverse proxy cleanly into Next.js + `dd-trace`.
- [ ] **Verify Synology Reverse Proxy header forwarding:** Confirm the DSM Reverse Proxy entry for `ryanjrichards.io` forwards incoming request headers without stripping `traceparent`, `tracestate`, or `x-datadog-*` (Nginx passes hyphenated `x-` and standard headers by default).
- [ ] **Verify end-to-end correlation:** Open a page load or resource request in **Digital Experience → RUM → Sessions**, click the linked **APM Trace** tab, and confirm the Next.js server span and server logs appear inline.

---

## 4. Software Catalog (`service.datadog.yaml`)

[`service.datadog.yaml`](../service.datadog.yaml) (`apiVersion: v3`, `kind: service`) at the repository root registers `service:portfolio` in the **Datadog Software Catalog**, declaring ownership, contacts, tier, lifecycle, languages (`typescript`, `nextjs`), and deep links to the GitHub repository, `README.md`, `docs/datadog-setup.md`, and live `/architecture` showcase alongside RUM (appId `f64eea10-d872-4f64-a263-a07392cf97b9`), APM + AppSec/SCA, Logs, Synthetics, CI Visibility, Code Security, and Cloudflare edge telemetry.

- [ ] **Auto-sync via GitHub App:** Once the Datadog GitHub App (Section 2) has read access to `ryanjrichards/portfolio`, Datadog automatically discovers and syncs `service.datadog.yaml` on pushes to `main`.
- [ ] **Verify in Datadog UI:** Open **Service Management → Software Catalog**, search for `portfolio`, and verify the **Ownership**, **Links**, **APM**, **RUM**, **Security**, and **CI/CD** panels resolve cleanly.

---

## 5. Deployment Events (`deploy.yml`)

Immediately after `docker compose up -d --build` succeeds in the `deploy` job of [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) (running on `[self-hosted, synology]`), the workflow emits a **Datadog Deployment Event** via the Events API v1 (`POST https://api.datadoghq.com/api/v1/events`):

- Guarded by `if: ${{ env.DATADOG_API_KEY != '' }}` and `continue-on-error: true` so deployments never fail if the secret is unset or intake is temporarily unreachable.
- Tagged with `service:portfolio`, `env:production`, `version:<deployed_sha>`, `source:github_actions`, and `event_type:deployment`, and includes the commit SHA, branch/actor, commit link, and GitHub Actions run URL.
- [ ] **Enable Event Overlays in Datadog:**
  - Open **Events → Explorer** and verify deployment events match `tags:service:portfolio event_type:deployment`.
  - On APM (`portfolio`), RUM, Infrastructure, and Cloudflare dashboards, add an **Events Overlay** query `tags:service:portfolio event_type:deployment` to display vertical release markers across latency, error rate, Web Vitals, and Synthetics graphs.

---

## 6. Cloudflare Integration (Edge Metrics, Logpush & Monitors)

Connect Cloudflare to Datadog to bring edge traffic, caching efficiency, DNS latency, HTTP 4xx/5xx responses, and WAF/bot threat telemetry into the same dashboards and monitors as origin APM and browser RUM.

### 6.1 Create a Scoped Cloudflare API Token

In **Cloudflare Dashboard → My Profile → API Tokens → Create Token → Create Custom Token** (do not use Cloudflare's legacy Global API Key), assign the exact permissions required by the Datadog Cloudflare integration:

| Scope | Permission | Access Level |
| --- | --- | --- |
| **Account** | Account Analytics | `Read` |
| **Account** | Account Settings | `Read` |
| **Account** | Workers Scripts | `Read` |
| **Account** | Workers Tail | `Read` |
| **Zone** | Analytics | `Read` |
| **Zone** | Load Balancers | `Read` |
| **Zone** | Workers Routes | `Read` |
| **Zone** | Zone | `Read` |

- **Account Resources:** Include → your Cloudflare account.
- **Zone Resources:** Include → Specific zone → `ryanjrichards.io` (or All zones).
- Copy the generated API token immediately; Cloudflare displays it once.

### 6.2 Configure the Datadog Cloudflare Integration Tile

- [ ] Open **Datadog → Integrations → Cloudflare** and click **Install**.
- [ ] Under **Configure → Add Cloudflare Account**, enter:
  - **Account Name:** e.g., `ryanjrichards-cloudflare`
  - **API Token:** paste the scoped Cloudflare API token created above (plus account email if prompted)
- [ ] Select the `ryanjrichards.io` zone and enable the resource categories you want collected (Web traffic / Zone Analytics, DNS, and optionally Workers / Load Balancers).
- [ ] Wait ~5–10 minutes for the first poll and confirm metrics populate the built-in **Cloudflare Overview** dashboard (**Dashboards → Cloudflare**).

### 6.3 Cloudflare Logpush & Datadog Cloudflare Log Pipeline

- **What works on Free / Pro / Business plans (no Logpush required):** All polled **Zone & Account Analytics metrics** (`cloudflare.requests.*`, `cloudflare.bandwidth.*`, `cloudflare.threats.*`, DNS query metrics) work out of the box on **Free** and **Pro** plans via the Datadog Cloudflare tile above.
- **Cloudflare Logpush plan requirements:**
  - Historically, **Cloudflare Logpush** required a **Cloudflare Enterprise** plan. While Cloudflare has rolled out self-service usage-based Logpush billing for core datasets such as **HTTP Requests** on Free, Pro, and Business plans, advanced security/observability datasets and fields (e.g., **Enterprise Firewall/WAF events**, **Bot Management** fields, and **Zero Trust** datasets) still require an **Enterprise** plan or corresponding paid add-ons.
- **If Logpush is enabled on your plan:**
  - [ ] Create a Logpush job in **Cloudflare Dashboard → Analytics & Logs → Logs → Add Logpush job** (or via Cloudflare's API `POST /zones/{zone_id}/logpush/jobs` using a token with **Zone → Logs: Write**; Zero Trust datasets also require **Zero Trust: PII Read**).
  - [ ] Choose dataset **`HTTP requests`** (and **`Firewall events`** if eligible on your plan).
  - [ ] Select **Datadog** as the destination:
    - **Endpoint (v2 recommended):** `http-intake.logs.datadoghq.com/api/v2/logs?ddsource=cloudflare&service=portfolio&ddtags=env:production` *(v1 alternative: `http-intake.logs.datadoghq.com/v1/input`)*
    - **Datadog API Key:** your `DATADOG_API_KEY`
    - **API `destination_conf` format:**
      ```text
      datadog://http-intake.logs.datadoghq.com/api/v2/logs?header_DD-API-KEY=<DATADOG_API_KEY>&ddsource=cloudflare&service=portfolio&ddtags=env:production
      ```
  - [ ] **Datadog Cloudflare Log Pipeline:** Installing the Cloudflare integration tile automatically enables the out-of-the-box **Cloudflare** pipeline under **Logs → Configuration → Pipelines**, remapping edge status, cache status, client IP, country, ray ID, and WAF fields and feeding **Datadog Cloud SIEM** detection rules.

### 6.4 Recommended Cloudflare Metrics & Monitors

Create these monitors under **Datadog → Monitors → New Monitor** (tag each with `service:portfolio` and `env:production`):

- [ ] **Cache Hit Ratio Drop:**
  - **Metrics:** `cloudflare.requests.cached` vs. `cloudflare.requests.all`
  - **Query:** `100 * sum:cloudflare.requests.cached{zone:ryanjrichards.io} / sum:cloudflare.requests.all{zone:ryanjrichards.io}`
  - **Alert idea:** Warn `< 70%`, Alert `< 50%` over 15 minutes (with a minimum total request volume guard so low-traffic periods do not false-alert).
- [ ] **Edge / Origin 5xx Error Spike:**
  - **Metric:** `cloudflare.requests.status` (filtered to `5xx` status codes for `zone:ryanjrichards.io`)
  - **Alert idea:** Alert on sustained 5xx responses (e.g., `> 5` requests or `> 1%` of total requests over 5 minutes) to catch Synology origin or reverse-proxy outages immediately.
- [ ] **Edge 4xx Error Spike:**
  - **Metric:** `cloudflare.requests.status` (filtered to `4xx` status codes for `zone:ryanjrichards.io`)
  - **Alert idea:** Warn on unusual 4xx rate spikes (broken links, redirect regressions, or aggressive vulnerability scanners).
- [ ] **WAF / Bot Threat Surge:**
  - **Metrics:** `cloudflare.threats.all`, sliced by `cloudflare.threats.type` and `cloudflare.threats.country`
  - **Alert idea:** Anomaly or threshold monitor on `sum:cloudflare.threats.all{zone:ryanjrichards.io}` to correlate edge threat surges with origin Datadog AppSec (`DD_APPSEC_ENABLED=true`) detections.

---

## 7. Recommended Datadog Synthetic Tests

Create the following Synthetic tests in **Datadog → UX Monitoring → Synthetic Tests** and tag every test with **`service:portfolio`**. The `synthetics` job in [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) automatically picks up and runs all tests matching `service:portfolio` after each deployment.

### API & SSL Tests

- [ ] **Apex Landing & Security Headers (`https://ryanjrichards.io`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io` → status `200 OK`, response time threshold, and assert security headers from [`next.config.ts`](../next.config.ts):
    - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: DENY`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy` header present
  - **SSL test:** Verify TLS certificate validity for `ryanjrichards.io` (e.g., valid chain and expiry > 14 days).
- [ ] **Architecture Page (`https://ryanjrichards.io/architecture`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io/architecture` → status `200 OK` and expected text in body.
- [ ] **Resume Page (`https://ryanjrichards.io/resume`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io/resume` → status `200 OK` and expected text in body.
- [ ] **Agent SEO Summary (`https://ryanjrichards.io/llms.txt`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io/llms.txt` → status `200 OK` and non-empty markdown/text body.
- [ ] **Sitemap (`https://ryanjrichards.io/sitemap.xml`)**
  - **API / HTTP test:** `GET https://ryanjrichards.io/sitemap.xml` → status `200 OK` and valid XML containing `/resume`, `/architecture`, and `/llms.txt`.
- [ ] **Canonical `www` → Apex Redirect (`https://www.ryanjrichards.io`)**
  - **API / HTTP test:** `GET https://www.ryanjrichards.io` (with **Follow redirects** disabled) → status `301` and `Location` header pointing to `https://ryanjrichards.io/`.

### Browser Test

- [ ] **Core User Journey (`https://ryanjrichards.io`)**
  - **Landing render:** Load `https://ryanjrichards.io` and assert hero heading and primary sections render cleanly.
  - **Dark mode toggle:** Click the theme toggle in the navbar and assert the theme switches and persists.
  - **Resume navigation:** Click the `/resume` link (navbar or footer) and assert `/resume` loads with career summary content.
