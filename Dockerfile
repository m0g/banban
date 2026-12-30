FROM node:24-trixie-slim AS base
WORKDIR /app
# Needed by the Prisma migration engine
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*

FROM base AS builder
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM base
ENV NODE_ENV=production \
    PORT=3000 \
    DATABASE_URL=file:/app/data/banban.db \
    STORAGE_DIR=/app/data/storage \
    BODY_SIZE_LIMIT=50M \
    CHECKPOINT_DISABLE=1

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/build ./build
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.js ./

# Everything persistent lives here: mount a volume on it
RUN mkdir -p /app/data/storage && chown -R node:node /app/data
VOLUME /app/data

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch(`http://127.0.0.1:${process.env.PORT}/healthz`).then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]

# Compose passes unset variables as empty strings, which the server rejects. Without ORIGIN, it uses
# https:// and the Host header, which is right behind a reverse proxy.
CMD ["sh", "-c", "[ -n \"$ORIGIN\" ] || unset ORIGIN; node_modules/.bin/prisma migrate deploy && exec node build"]
