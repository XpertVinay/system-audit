# SystemAudit — Engineering Rules & Standards

> **Version:** 1.0  
> **Date:** 2026-08-26  
> **Author:** Businzo Technologies  
> **Status:** Active — All contributors must comply

---

## 1. Non-Negotiable Rules

> [!CAUTION]
> Violation of any rule in this section is a **blocking issue** and must be resolved before merge.

### R-001: Multi-Tenant Data Isolation
- Every database table with tenant-scoped data **MUST** have an `org_id` column
- PostgreSQL Row-Level Security (RLS) **MUST** be enabled on all tenant-scoped tables
- Every API endpoint **MUST** extract `org_id` from the JWT and inject it into the database context
- **NEVER** allow a user to specify `org_id` in the request body — it is always derived from the JWT
- Cross-tenant data access is a **critical security vulnerability** and must trigger an incident

### R-002: Authentication & Authorization
- All API endpoints (except public/auth) **MUST** require a valid JWT
- JWT validation **MUST** be performed at the API Gateway AND at the service level
- RBAC policies **MUST** be evaluated before any data access
- Social login tokens from Google/Microsoft/Apple **MUST NEVER** be stored — only the user profile data
- Refresh tokens **MUST** be rotated on every use
- MFA **MUST** be enforced for Org Admin and Super Admin roles

### R-003: Secrets & Configuration
- **ZERO** hardcoded secrets, API keys, or credentials in source code
- All secrets **MUST** be managed via environment variables or a secrets manager (AWS Secrets Manager / HashiCorp Vault)
- `.env` files **MUST** be in `.gitignore`
- Environment variables **MUST** be validated at service startup — fail fast if missing

### R-004: Input Validation
- All user input **MUST** be validated at both client and server side
- Use schema validation (Zod for TypeScript, Joi for NestJS DTOs)
- Never trust client-supplied `org_id`, `user_id`, or role claims outside of JWT
- Sanitize all inputs to prevent injection attacks (SQL, NoSQL, XSS, Command)

### R-005: Error Handling
- **NEVER** expose internal error details (stack traces, SQL queries, internal IPs) to clients
- All errors **MUST** use structured error responses:
  ```json
  {
    "error": {
      "code": "ERR_FORBIDDEN",
      "message": "You do not have access to this resource",
      "request_id": "req-abc-123",
      "timestamp": "2026-08-26T14:45:39Z"
    }
  }
  ```
- All errors **MUST** be logged with full context (request ID, user ID, tenant ID, stack trace) server-side

### R-006: Constants
- **NEVER** do noe hard-code any data inside the program files, instead use `/constants/<targetname>.ts` to store constants.

### R-007: DB Backed data
- **SHOULD** be always stored in database if it is meant to be changed by admin user 

---

## 2. Code Quality Standards

### R-010: TypeScript
- **Strict mode** enabled in all `tsconfig.json` files (`strict: true`)
- No `any` types without inline justification comment
- Prefer `interface` over `type` for object shapes
- Use `readonly` for immutable data
- Use `enum` for fixed value sets
- Max function length: 50 lines (excluding tests)
- Max file length: 400 lines

### R-011: Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Files (components) | kebab-case | `audit-dashboard.tsx` |
| Files (services) | kebab-case | `vuln-scanner.service.ts` |
| Files (tests) | kebab-case + `.test` | `vuln-scanner.service.test.ts` |
| Classes | PascalCase | `VulnScannerService` |
| Interfaces | PascalCase with `I` prefix | `IAuditRun` |
| Types | PascalCase | `AuditSeverity` |
| Functions | camelCase | `runSecurityScan()` |
| Constants | UPPER_SNAKE_CASE | `MAX_SCAN_TIMEOUT` |
| Environment vars | UPPER_SNAKE_CASE | `DATABASE_URL` |
| Database tables | snake_case, plural | `audit_runs` |
| Database columns | snake_case | `created_at` |
| API routes | kebab-case | `/api/v1/audit-runs` |
| Event topics | dot.notation | `audit.scan.completed` |

### R-012: Git Standards
- **Conventional Commits** format is mandatory:
  ```
  feat(auth): add Apple Sign-In integration
  fix(rbac): prevent cross-tenant data leak in project listing
  docs(api): update OWASP audit endpoint documentation
  chore(deps): upgrade NestJS to v10.3
  refactor(scanner): extract SAST logic into separate module
  test(auth): add MFA verification unit tests
  perf(report): optimize PDF generation with streaming
  ci(pipeline): add security scan stage to CI
  security(rbac): patch tenant isolation bypass vulnerability
  ```
- Branch naming: `{type}/{ticket-id}-{short-description}`
  ```
  feature/SA-123-add-apple-signin
  fix/SA-456-tenant-isolation-bypass
  hotfix/SA-789-critical-auth-bug
  ```
- **No direct commits to `main` or `develop`** — always via PR
- **Minimum 1 reviewer** for PRs, **2 reviewers** for security-related changes
- Squash merge to `main`

### R-013: Testing
- **Unit tests:** ≥ 80% coverage on all services
- **Integration tests:** Critical flows (auth, tenant isolation, audit execution)
- **E2E tests:** Happy path for all user-facing workflows
- **Security tests:** Tenant isolation, RBAC bypass, injection attacks
- Test framework: Jest (unit/integration), Playwright (E2E)
- **No PR merge without passing CI** (lint, test, build)

### R-014: API Design
- RESTful API design following OpenAPI 3.1 specification
- API versioning via URL path (`/api/v1/`, `/api/v2/`)
- Consistent response envelope:
  ```json
  {
    "data": { ... },
    "meta": { "page": 1, "limit": 20, "total": 100 },
    "links": { "self": "...", "next": "...", "prev": "..." }
  }
  ```
- Pagination: cursor-based for large datasets, offset-based for small
- Rate limiting: configurable per tenant plan tier
- All endpoints documented in OpenAPI spec before implementation

---

## 3. Security Rules

### R-020: OWASP Compliance
- Platform itself **MUST** pass its own OWASP Top 10: 2025 audit
- All 10 categories must be actively mitigated in the codebase
- Security review required for every PR touching auth, RBAC, or data access

### R-021: Data Protection
- PII must be encrypted at rest (AES-256) and in transit (TLS 1.3)
- Audit logs must be immutable (append-only, no UPDATE/DELETE)
- Log retention: 7 years for financial compliance data
- Data deletion must support GDPR right-to-erasure (soft delete + scheduled purge)
- No PII in logs — use redaction filters

### R-022: Dependency Management
- All dependencies must be pinned to exact versions in `package-lock.json`
- Automated vulnerability scanning (npm audit, Snyk) in CI pipeline
- **Critical CVEs:** Must be patched within 24 hours
- **High CVEs:** Must be patched within 72 hours
- **Medium CVEs:** Must be patched within 1 week
- No packages with restrictive licenses (GPL) in core platform code

### R-023: Infrastructure Security
- All containers must run as non-root
- Container images must be scanned before deployment (Trivy)
- Kubernetes secrets must use Sealed Secrets or External Secrets Operator
- Network policies must enforce least-privilege communication
- All inter-service communication must use mTLS

---

## 4. Microservice Rules

### R-030: Service Boundaries
- Each microservice owns its data — no shared databases
- Services communicate via:
  - **Sync:** gRPC (service-to-service), REST (client-to-service)
  - **Async:** Message bus (RabbitMQ/NATS) for events
- Services must be independently deployable
- Services must implement health checks (`/health`, `/ready`)
- Services must implement graceful shutdown

### R-031: Service Template
Every microservice must include:
```
service-name/
├── src/
│   ├── main.ts                    # Entry point
│   ├── app.module.ts              # Root module
│   ├── config/
│   │   └── configuration.ts       # Env var validation & loading
│   ├── common/
│   │   ├── guards/                # Auth, RBAC guards
│   │   ├── interceptors/          # Logging, tracing, tenant context
│   │   ├── filters/               # Exception filters
│   │   ├── pipes/                 # Validation pipes
│   │   └── decorators/            # Custom decorators
│   ├── modules/
│   │   └── <domain>/
│   │       ├── <domain>.module.ts
│   │       ├── <domain>.controller.ts
│   │       ├── <domain>.service.ts
│   │       ├── <domain>.repository.ts
│   │       ├── dto/
│   │       ├── entities/
│   │       └── interfaces/
│   └── health/
│       └── health.controller.ts
├── test/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── database/                      # Database models & migrations (Sequelize)
│   ├── models/                    # Sequelize models
│   ├── migrations/                # Database migrations
│   └── seeders/                   # Initial database seeds
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── tsconfig.json
├── jest.config.js
├── package.json
└── README.md
```

### R-032: Service Communication Contract
- All service APIs must have an OpenAPI/gRPC proto definition before implementation
- Breaking changes require API version bump and migration plan
- Event schemas must be versioned (e.g., `audit.scan.completed.v1`)
- Dead letter queues must be configured for all message consumers

---

## 5. Frontend Rules

### R-040: Design System
- Follow the DevlupSoft Design System (see [Design Document](file:///Users/vinaykumar/Desktop/IMP/DevlupSoft/SystemAudit/docs/05-DESIGN.md))
- Use design tokens for all colors, spacing, typography — no magic numbers
- Mobile-first responsive design
- WCAG 2.2 AA accessibility compliance
- All interactive elements must have unique, descriptive IDs

### R-041: State Management
- Server state: React Query (TanStack Query)
- Client state: Zustand (minimal global state)
- Form state: React Hook Form + Zod validation
- URL state: Next.js router parameters

### R-042: Performance
- Lighthouse score ≥ 90 for all pages
- First Contentful Paint (FCP) < 1.5s
- Largest Contentful Paint (LCP) < 2.5s
- Cumulative Layout Shift (CLS) < 0.1
- Time to Interactive (TTI) < 3.5s
- Bundle size monitored and budgeted per route

---

## 6. Documentation Rules

### R-050: Required Documentation

| Document | When Required | Owner |
|----------|--------------|-------|
| API Spec (OpenAPI) | Before implementation | Backend team |
| Database Schema | Before migration | Database team |
| Architecture Decision Record | Major decisions | Architect |
| Runbook | Before production deployment | DevOps team |
| User Guide | Before feature release | Product team |
| Security Review | Before auth/RBAC changes | Security team |

### R-051: Code Documentation
- All public functions/methods must have JSDoc comments
- Complex business logic must have inline comments explaining "why" not "what"
- README.md required in every service directory
- `CHANGELOG.md` maintained per service

---

## 7. Operational Rules

### R-060: Deployment
- All deployments via CI/CD pipeline (GitHub Actions)
- No manual deployments to production
- Canary deployments for critical services
- Rollback capability within 5 minutes
- Feature flags for gradual rollout (LaunchDarkly / Unleash)

### R-061: Incident Management
- Security incidents must be reported within 1 hour
- P0 (platform down) — 15 min response, 1 hour resolution target
- P1 (feature broken) — 1 hour response, 4 hour resolution target
- P2 (degraded) — 4 hour response, 24 hour resolution target
- Post-incident review (PIR) within 48 hours for P0/P1

### R-062: Monitoring
- All services must expose Prometheus metrics
- Alerting rules for:
  - Error rate > 1%
  - P99 latency > 5 seconds
  - CPU usage > 80% for 5 minutes
  - Memory usage > 85%
  - Disk usage > 90%
  - Cross-tenant data access attempt (CRITICAL)

---

*These rules are mandatory for all contributors (human and AI). Non-compliance must be flagged in code review and resolved before merge.*
