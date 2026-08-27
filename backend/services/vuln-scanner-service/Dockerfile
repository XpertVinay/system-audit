FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* tsconfig.base.json turbo.json ./
COPY backend/tsconfig.base.json ./backend/
COPY backend/packages/ ./backend/packages/
COPY backend/services/vuln-scanner-service/package.json ./backend/services/vuln-scanner-service/

RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
RUN pnpm install --frozen-lockfile || pnpm install

COPY backend/services/vuln-scanner-service/ ./backend/services/vuln-scanner-service/

RUN pnpm --filter @systemaudit/shared-types run build \
 && pnpm --filter @systemaudit/shared-utils run build \
 && pnpm --filter @systemaudit/vuln-scanner-service run build

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3006

COPY --from=builder /app/package.json /app/pnpm-workspace.yaml /app/pnpm-lock.yaml* ./
COPY --from=builder /app/backend/ ./backend/
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3006

CMD ["node", "backend/services/vuln-scanner-service/dist/main"]
