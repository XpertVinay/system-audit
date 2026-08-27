# ============================================
# Organization Service — Production Dockerfile
# ============================================
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* tsconfig.base.json ./
COPY backend/tsconfig.base.json ./backend/
COPY backend/packages/ ./backend/packages/
COPY backend/services/org-service/package.json ./backend/services/org-service/

RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
RUN pnpm install --frozen-lockfile || pnpm install

COPY backend/services/org-service/ ./backend/services/org-service/

RUN pnpm --filter @systemaudit/shared-types run build \
 && pnpm --filter @systemaudit/shared-utils run build \
 && pnpm --filter @systemaudit/org-service run build

FROM node:22-alpine AS production

WORKDIR /app

RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=builder --chown=appuser:appgroup /app ./

WORKDIR /app/backend/services/org-service
USER appuser

EXPOSE 3003

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3003/api/v1/health || exit 1

CMD ["node", "dist/main.js"]
