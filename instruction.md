# SystemAudit — Root Instruction & Phase Progress Tracker

> **Status:** ACTIVE — Living Document  
> **Last Updated:** 2026-08-26  
> **Scope:** All AI agents & contributors working on this repo

---

## Purpose

This document is the **single source of truth** for phase-wise development progress, validation checkpoints, and sprint-level instructions. Every AI agent session MUST:

1. **Read this file first** before making any changes
2. **Validate the last completed phase/task** before starting new work
3. **Update this file** after completing any phase/task
4. **Follow the reference patterns** established by the auth-service boilerplate

---

## Workspace Structure

The project separates concerns cleanly between backend microservices/packages and frontend portals:

```
SystemAudit/
├── backend/                     # All NestJS microservices, shared packages, infra
│   ├── services/
│   │   ├── auth-service/        # Auth Service (NestJS 11.2) - Port 3001
│   │   ├── user-service/        # User Service (NestJS 11.2) - Port 3002
│   │   └── org-service/         # Organization Service (NestJS 11.2) - Port 3003
│   ├── packages/
│   │   ├── shared-types/        # @systemaudit/shared-types workspace package (Shared with Frontend)
│   │   └── shared-utils/        # @systemaudit/shared-utils (logger, crypto, validators)
│   ├── infra/                   # Docker scripts & Nginx configs
│   └── tsconfig.base.json       # Backend TypeScript base config
├── frontend/                    # All frontend portals & web apps
│   └── web/                     # Next.js 16.3 Web Dashboard Shell (Port 3000)
├── docs/                        # System audit architecture & rules documentation
├── example/                     # Original boilerplate reference
├── docker-compose.yml           # Postgres 17, Redis 7, RabbitMQ 4.1, Auth, Web, Nginx
├── pnpm-workspace.yaml          # Root workspace linking backend & frontend
├── turbo.json                   # Root build pipeline
├── .gitignore                   # Ignore node_modules, build outputs, .env, IDE files
├── .dockerignore                # Docker build ignore filters
└── instruction.md               # Master instructions & progress log (THIS FILE)
```

---

## Phase Progress Tracker

### ✅ Phase 0: Boilerplate & Documentation (COMPLETED)
| # | Task | Status | Deliverable |
|---|------|--------|-------------|
| P0-001 | PRD document | ✅ Done | `docs/01-PRD.md` |
| P0-002 | Architecture document | ✅ Done | `docs/02-ARCHITECTURE.md` |
| P0-003 | Engineering rules | ✅ Done | `docs/03-RULES.md` |
| P0-004 | Phase roadmap | ✅ Done | `docs/04-PHASES.md` |
| P0-005 | Design system doc | ✅ Done | `docs/05-DESIGN.md` |
| P0-006 | Environment doc | ✅ Done | `docs/06-ENVIRONMENT.md` |
| P0-007 | Agent rules (AGENTS.md) | ✅ Done | `.agents/AGENTS.md` |

### ✅ Phase 0.5: Auth Service Reference Boilerplate (COMPLETED)
| # | Task | Status | Deliverable |
|---|------|--------|-------------|
| P0.5-001 | Monorepo setup (Turborepo + pnpm) | ✅ Done | `turbo.json`, `pnpm-workspace.yaml` |
| P0.5-002 | Shared types package | ✅ Done | `backend/packages/shared-types/` |
| P0.5-003 | Shared utils package | ✅ Done | `backend/packages/shared-utils/` |
| P0.5-004 | Auth service scaffold (NestJS 11) | ✅ Done | `backend/services/auth-service/` |
| P0.5-005 | Google OAuth 2.0 strategy | ✅ Done | `strategies/google.strategy.ts` |
| P0.5-006 | JWT strategy & guard | ✅ Done | `strategies/jwt.strategy.ts`, `guards/jwt-auth.guard.ts` |
| P0.5-007 | Token service (generate, rotate, revoke) | ✅ Done | `modules/token/token.service.ts` |
| P0.5-008 | Sequelize models (User, RefreshToken) | ✅ Done | `database/models/` |
| P0.5-009 | Redis caching layer | ✅ Done | `redis/redis.service.ts` |
| P0.5-010 | Structured error handling | ✅ Done | `common/filters/http-exception.filter.ts` |
| P0.5-011 | Tenant context interceptor | ✅ Done | `common/interceptors/tenant-context.interceptor.ts` |
| P0.5-012 | Docker Compose (Postgres 17, Redis 7, RabbitMQ 4.1, Nginx) | ✅ Done | `docker-compose.yml` |
| P0.5-013 | Next.js web app shell | ✅ Done | `frontend/web/` |
| P0.5-014 | Swagger/OpenAPI docs | ✅ Done | `main.ts` — `/api/docs` |
| P0.5-015 | Unit tests (AuthService, TokenService) | ✅ Done | `*.spec.ts` files |
| P0.5-016 | Working Google OAuth end-to-end flow | ✅ Done | Validated via Docker Compose |

---

### ✅ Phase 1: Foundation & Core Infrastructure

#### ✅ Sprint 1.1: Monorepo Restructure, Auth & Dockerization (COMPLETED)
| # | Task | Status | Notes |
|---|------|--------|-------|
| P1-S1-001 | Restructure monorepo into `/backend` & `/frontend` | ✅ Done | Isolated backend & frontend roots |
| P1-S1-002 | Upgrade all dependencies to latest stable | ✅ Done | NestJS 11.2, Next.js 16.3, Zod 4.4, ioredis 6.0, Pino 10.3 |
| P1-S1-003 | Add `.gitignore` & `.dockerignore` | ✅ Done | Clean ignores for git and Docker build contexts |
| P1-S1-004 | Containerize full stack via Docker Compose | ✅ Done | Postgres 17, Redis 7, RabbitMQ 4.1, Auth, Web, Nginx |
| P1-S1-005 | Complete OAuth strategies (Microsoft Azure AD, Apple) | ✅ Done | `microsoft.strategy.ts`, `apple.strategy.ts` |
| P1-S1-006 | Email/password local registration & login | ✅ Done | `POST /api/v1/auth/register`, `POST /api/v1/auth/login` |
| P1-S1-007 | MFA (TOTP) implementation | ✅ Done | `MfaModule` with `otplib` & QR code generation |
| P1-S1-008 | Password reset flow | ✅ Done | `POST /api/v1/auth/forgot-password`, `POST /api/v1/auth/reset-password` |
| P1-S1-009 | Combined Loss Impact Analytics & Graph | ✅ Done | `GET /api/v1/analytics/loss-metrics` & `CombinedLossGraph` UI |

#### ✅ Sprint 1.2: User & Organization Services (COMPLETED)
| # | Task | Status | Notes |
|---|------|--------|-------|
| P1-S2-001 | User service scaffold (`backend/services/user-service`) | ✅ Done | Profile CRUD, preferences, locale (Port 3002) |
| P1-S2-002 | Organization service scaffold (`backend/services/org-service`) | ✅ Done | Org CRUD, tenant context, slug index (Port 3003) |
| P1-S2-003 | Member invitation flow | ✅ Done | `POST /api/v1/organizations/:id/invitations` & accept token |
| P1-S2-004 | Shared types expansion | ✅ Done | `IOrg`, `IOrgMember`, `IInvitation` in `@systemaudit/shared-types` |
| P1-S2-005 | Root Infra Refactoring | ✅ Done | Separated `infra/docker/` compose files, Nginx gateway, service Dockerfiles & scripts |

#### ✅ Sprint 1.3: RBAC & Project Services (COMPLETED)
| # | Task | Status | Notes |
|---|------|--------|-------|
| P1-S3-001 | RBAC service scaffold (`backend/services/rbac-service`) | ✅ Done | Role/permission management (Port 3005) |
| P1-S3-002 | Permission matrix implementation | ✅ Done | Resource × Action × Role & policy evaluation engine with Redis cache |
| P1-S3-003 | Project service scaffold (`backend/services/project-service`) | ✅ Done | Project CRUD - Web/Mobile (Port 3004) |
| P1-S3-004 | Domain/target verification | ✅ Done | LAW I DNS TXT, HTML Meta, & HTTP challenge file verification engine |

#### ⏳ Sprint 1.4: API Gateway & Frontend Shell
| # | Task | Status | Notes |
|---|------|--------|-------|
| P1-S4-001 | API Gateway rate limiting per tenant | ✅ Done | Tenant-aware rate limits in Nginx (`$http_x_tenant_id` + `$remote_addr` fallback) |
| P1-S4-002 | Next.js Dashboard Layout & Sidebar | ✅ Done | Refactored shell to Cybernetic Vanguard Stitch design (9908889517035336844) |
| P1-S4-003 | Project & Target UI Pages | ✅ Done | Refactored target cards & LAW I Non-Invasive Domain Ownership Verification Wizard |
| P1-S4-004 | Member & RBAC Management UI | ✅ Done | Refactored member management & LAW III FDE Scoped Access Manager |

---

### 🚀 Phase 2: Core Audit Engine (IN PROGRESS)

#### 🔄 Sprint 2.1: Security Scanning & Compliance Services
| # | Task | Status | Notes |
|---|------|--------|-------|
| P2-S1-001 | Vulnerability Scanner service scaffold (`backend/services/vuln-scanner-service`) | ✅ Done | SAST, DAST, SCA orchestration engine (Port 3006) |
| P2-S1-002 | OWASP Audit service scaffold (`backend/services/owasp-audit-service`) | ✅ Done | OWASP Web Top 10 (2025) & Mobile Top 10 (2024) engine (Port 3007) |
| P2-S1-003 | Dependency Scanner service scaffold (`backend/services/dep-scanner-service`) | ✅ Done | CVE database matching & package health engine (Port 3008) |

---

## Service Port Allocation

| Service | Port | Status | Container / Path |
|---------|------|--------|------------------|
| nginx | 80 | ✅ Configured | `systemaudit-nginx` |
| web | 3000 | ✅ Running | `systemaudit-web` |
| auth-service | 3001 | ✅ Running | `backend/services/auth-service` |
| user-service | 3002 | ✅ Scaffolded & Tested | `backend/services/user-service` |
| org-service | 3003 | ✅ Scaffolded & Tested | `backend/services/org-service` |
| project-service | 3004 | ✅ Scaffolded & Tested | `backend/services/project-service` |
| rbac-service | 3005 | ✅ Scaffolded & Tested | `backend/services/rbac-service` |
| vuln-scanner-service | 3006 | ✅ Scaffolded & Built | `backend/services/vuln-scanner-service` |
| owasp-audit-service | 3007 | ✅ Scaffolded & Built | `backend/services/owasp-audit-service` |
| dep-scanner-service | 3008 | ✅ Scaffolded & Built | `backend/services/dep-scanner-service` |
| postgres | 5432 | ✅ Running | `systemaudit-postgres` |
| redis | 6379 | ✅ Running | `systemaudit-redis` |
| rabbitmq | 5672 / 15672 | ✅ Running | `systemaudit-rabbitmq` |

---

## Standard API Response Envelope & Swagger Specification (R-014)

All backend microservices MUST follow the unified API response envelope structure for both success and error responses.

```json
{
  "success": true,
  "code": 200,
  "data": { ... },
  "meta_data": {
    "filters": { ... },
    "pagination": { "page": 1, "limit": 10, "total": 100, "totalPages": 10 },
    "sortings": { ... }
  },
  "debug": null
}
```

### Response Key Specifications

1. **`success`** (`boolean`): `true` for 2xx HTTP response status codes; `false` for 4xx and 5xx status codes.
2. **`code`** (`number`): HTTP status code matching REST standards (e.g. `200`, `201`, `400`, `401`, `403`, `404`, `409`, `422`, `429`, `500`, `503`).
3. **`data`** (`object` | `array`): Primary response payload object or array. On error, contains `{ "error": string, "message": string | string[], "details": array }`.
4. **`meta_data`** (`object` | `null`): Holds filters, pagination, sortings, or extra metadata. `null` if not applicable.
5. **`debug`** (`object` | `null`): Exposes diagnostic reference info (e.g. `requestId`, `path`, `method`, `timestamp`) ONLY in local/development environments (`NODE_ENV !== 'production'`). Strictly `null` in production.

### Swagger OpenAPI Documentation Rules (2xx, 4xx, 5xx)

Every controller endpoint across all microservices must be annotated using `@ApiStandardResponses()` or `@ApiStandardResponse()` from `@systemaudit/shared-utils`:

- **2xx Responses**: 200 OK, 201 Created, 204 No Content wrapped in standard envelope structure.
- **4xx Responses**: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable Entity, 429 Too Many Requests.
- **5xx Responses**: 500 Internal Server Error, 503 Service Unavailable.

---

*This document is auto-maintained. Every agent session must check, validate, and update before proceeding.*
