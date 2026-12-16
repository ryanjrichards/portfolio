FROM node:24-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG NEXT_PUBLIC_APP_VERSION=1.0.0
ENV NEXT_PUBLIC_APP_VERSION=$NEXT_PUBLIC_APP_VERSION
ARG NEXT_PUBLIC_BOOKING_URL=
ENV NEXT_PUBLIC_BOOKING_URL=$NEXT_PUBLIC_BOOKING_URL
# Keep a copy of the browser bundles with their source maps for the "sourcemaps" stage, then
# strip the maps from what ships so they are never served publicly.
RUN npm run build \
  && mkdir -p /sourcemaps && cp -r .next/static /sourcemaps/static \
  && find .next/static -name "*.map" -type f -delete \
  && npm prune --omit=dev

# CI exports this stage (docker build --target sourcemaps --output type=local) and uploads it to
# Datadog, so stack traces are unminified with maps from the exact build that is deployed.
FROM scratch AS sourcemaps
COPY --from=builder /sourcemaps /

FROM node:24-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
# Next.js writes its image-optimization cache under .next at runtime, so the app user owns it.
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/app/lib/datadog.ts ./app/lib/datadog.ts
# Run as the image's unprivileged "node" user rather than root.
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --start-interval=2s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
CMD ["./node_modules/.bin/next", "start"]
