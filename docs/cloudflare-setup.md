# Cloudflare edge caching

Every page on ryanjrichards.io is built ahead of time, and Next.js marks those pages as
cacheable by a CDN (`Cache-Control: s-maxage=31536000`). With the settings below, Cloudflare
keeps a copy of each page and serves it from the edge:

- Pages load from the Cloudflare location nearest the visitor instead of the NAS.
- If the NAS is down or restarting, Cloudflare keeps serving the pages it already holds.
- The deploy workflow purges the cache as soon as a new release is healthy, so visitors get the
  new release right away.

Responses that must never be cached already say so, and Cloudflare honors that:

| Path | Header | Cached at the edge |
|---|---|---|
| Pages (`/`, `/resume`, `/writing/...`, ...) | `s-maxage=31536000` | Yes, until the next deploy purges it |
| `/_next/static/*` | `public, max-age=31536000, immutable` | Yes (file names change every build) |
| `/api/geo` | `private, no-store` and `CDN-Cache-Control: no-store` | No (the visitor's country) |
| `/api/health` | `no-store` | No |
| Unknown pages (404) | `private, no-cache, no-store` | No |

## 1. Cache rule

Cloudflare does not cache HTML unless a rule says so.

**Caching → Cache Rules → Create rule**

- **Rule name:** Cache pre-built pages
- **When incoming requests match:** custom filter expression

  ```
  (http.host eq "ryanjrichards.io" and not starts_with(http.request.uri.path, "/api/"))
  ```

- **Cache eligibility:** Eligible for cache
- **Edge TTL:** Use cache-control header if present, bypass cache if not
- **Browser TTL:** Respect origin TTL
- **Cache key:** leave the query string included (the default). Next.js uses the `_rsc` query
  parameter to tell HTML apart from client-side navigation data, so both must be cached
  separately.
- **Serve stale content while revalidating:** on

Deploy, then check: request a page twice and look for `cf-cache-status: HIT` on the second
response. `/api/geo` should show `DYNAMIC` or `BYPASS`.

## 2. Purge on deploy

The deploy workflow purges the whole zone after the new container passes its health check. It
needs two repository secrets (**Settings → Secrets and variables → Actions**):

| Secret | Where to get it |
|---|---|
| `CLOUDFLARE_ZONE_ID` | Cloudflare dashboard → ryanjrichards.io → Overview → API → Zone ID |
| `CLOUDFLARE_API_TOKEN` | My Profile → API Tokens → Create Token → Custom token with **Zone → Cache Purge → Purge**, limited to the ryanjrichards.io zone |

Without them, deploys still succeed and print a warning. In that case, **do not** turn on the
cache rule. Cloudflare would keep serving the previous release for up to a year.

## 3. Optional: Always Online

**Caching → Configuration → Always Online** also lets Cloudflare show an archived copy of a
page it does not hold. The cache rule above covers the pages people actually visit, so this is
only a fallback.
