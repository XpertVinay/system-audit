# ============================================
# Organization Service — Multi-stage Dockerfile
# ============================================
# Security: Runs as non-root user (R-023)
# ============================================

# ── Stage 1: Build ──────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

# Copy workspace root files for monorepo dependency resolution
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* tsconfig.base.json ./
COPY backend/tsconfig.base.json ./backend/
COPY backend/packages/ ./backend/packages/
COPY backend/services/org-service/package.json ./backend/services/org-service/

# Install dependencies
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
RUN pnpm install --frozen-lockfile || pnpm install

# Copy org-service source code
COPY backend/services/org-service/ ./backend/services/org-service/

# Build shared packages and org service
RUN pnpm --filter @systemaudit/shared-types run build \
 && pnpm --filter @systemaudit/shared-utils run build \
 && pnpm --filter @systemaudit/org-service run build

# ── Stage 2: Production ────────────────────
FROM node:22-alpine AS production

WORKDIR /app

# Create non-root user (R-023)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy built workspace
COPY --from=builder --chown=appuser:appgroup /app ./

WORKDIR /app/backend/services/org-service

# Switch to non-root user
USER appuser

# Expose service port
EXPOSE 3003

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3003/api/v1/health || exit 1

# Start NestJS service
CMD ["node", "dist/main.js"]
