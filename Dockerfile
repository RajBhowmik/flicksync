FROM node:20-slim AS frontend-build
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json* ./
RUN if [ -f package-lock.json ]; then \
      npm ci --no-audit --no-fund || \
      (echo "lockfile out of sync — regenerating" && rm -f package-lock.json && npm install --no-audit --no-fund); \
    else \
      npm install --no-audit --no-fund; \
    fi
COPY frontend/ ./
RUN npm run build

FROM node:20-slim AS backend-deps
RUN apt-get update && apt-get install -y --no-install-recommends dumb-init openssl ca-certificates curl && rm -rf /var/lib/apt/lists/*
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json* ./
COPY backend/prisma ./prisma/
RUN if [ -f package-lock.json ]; then \
      npm ci --no-audit --no-fund || \
      (echo "lockfile out of sync — regenerating" && rm -f package-lock.json && npm install --no-audit --no-fund); \
    else \
      npm install --no-audit --no-fund; \
    fi
RUN npx prisma generate

FROM node:20-slim AS production
RUN apt-get update && apt-get install -y --no-install-recommends dumb-init openssl ca-certificates curl && rm -rf /var/lib/apt/lists/*
RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser
WORKDIR /app/backend

COPY --from=backend-deps /app/backend/node_modules ./node_modules
COPY --from=backend-deps /app/backend/prisma ./prisma
COPY backend/ ./
COPY --from=frontend-build /app/frontend/dist ../frontend/dist

RUN chown -R appuser:appgroup /app
USER appuser

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

CMD ["sh", "-c", "npx prisma migrate deploy 2>/dev/null || (npx prisma db push --skip-generate --accept-data-loss && npx prisma migrate deploy) && dumb-init node server.js"]