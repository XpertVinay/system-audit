# ============================================
# Next.js Web App — Production Dockerfile
# ============================================
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* tsconfig.base.json ./
COPY backend/tsconfig.base.json ./backend/
COPY backend/packages/shared-types/ ./backend/packages/shared-types/
COPY frontend/web/package.json ./frontend/web/

RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
RUN pnpm install --frozen-lockfile || pnpm install

COPY frontend/web/ ./frontend/web/

ENV NEXT_TELEMETRY_DISABLED 1
ENV NODE_ENV production

RUN pnpm --filter @systemaudit/shared-types run build \
 && pnpm --filter @systemaudit/web run build

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=builder /app/frontend/web/public ./frontend/web/public
COPY --from=builder /app/frontend/web/.next/standalone ./
COPY --from=builder /app/frontend/web/.next/static ./frontend/web/.next/static

USER appuser

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/login || exit 1

CMD ["node", "frontend/web/server.js"]
