# SystemAudit — System Architecture Document

> **Version:** 1.0  
> **Date:** 2026-08-26  
> **Author:** Businzo Technologies  
> **Status:** Draft — Pending Approval

---

## 1. Architecture Overview

SystemAudit follows a **microservice architecture** with clear service boundaries, event-driven communication, and strict multi-tenant data isolation. The system is designed for horizontal scalability, zero-trust security, and independent deployability of each service.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                    CLIENT LAYER                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                │
│  │  Web App     │  │  Mobile Web  │  │  Admin Panel │  │  CLI Tool    │                │
│  │  (Next.js)   │  │  (Responsive)│  │  (Next.js)   │  │  (Node.js)   │                │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘                │
│         │                  │                  │                  │                       │
└─────────┼──────────────────┼──────────────────┼──────────────────┼───────────────────────┘
          │                  │                  │                  │
          ▼                  ▼                  ▼                  ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                              API GATEWAY (Kong / Traefik)                               │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┬──────────────┐           │
│  │ Rate Limiting│ JWT Validate │ Tenant Route │ Load Balance │ API Versioning│           │
│  └──────────────┴──────────────┴──────────────┴──────────────┴──────────────┘           │
└───────────────────────────────────┬──────────────────────────────────────────────────────┘
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
          ▼                         ▼                         ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  CORE SERVICES   │  │  AUDIT SERVICES  │  │  PLATFORM SVCS   │
│                  │  │                  │  │                  │
│ • Auth Service   │  │ • Vuln Scanner   │  │ • Notification   │
│ • User Service   │  │ • OWASP Audit    │  │ • Report Engine  │
│ • Org Service    │  │ • Pentest Engine │  │ • Billing        │
│ • Project Svc    │  │ • Load Tester    │  │ • Analytics      │
│ • RBAC Service   │  │ • Code Review    │  │ • File Storage   │
│                  │  │ • SEO Audit      │  │ • Scheduler      │
│                  │  │ • DevOps Audit   │  │ • FDE Manager    │
│                  │  │ • Dep Scanner    │  │                  │
└────────┬─────────┘  └────────┬─────────┘  └────────┬─────────┘
         │                     │                      │
         ▼                     ▼                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                           MESSAGE BUS (RabbitMQ / NATS)                                │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┬──────────────┐           │
│  │ audit.started│ audit.done   │ vuln.found   │ report.ready │ fde.assigned │           │
│  └──────────────┴──────────────┴──────────────┴──────────────┴──────────────┘           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
         │                     │                      │
         ▼                     ▼                      ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                              DATA LAYER                                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                │
│  │ PostgreSQL   │  │ MongoDB      │  │ Redis        │  │ MinIO/S3     │                │
│  │ (Relational) │  │ (Audit Logs) │  │ (Cache/Queue)│  │ (File Store) │                │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘                │
│  ┌──────────────┐  ┌──────────────┐                                                    │
│  │ Elasticsearch│  │ ClickHouse   │                                                    │
│  │ (Search/Logs)│  │ (Analytics)  │                                                    │
│  └──────────────┘  └──────────────┘                                                    │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Microservice Catalog

### 2.1 Core Services

| Service | Port | Database | Responsibility |
|---------|------|----------|---------------|
| **auth-service** | 3001 | PostgreSQL | OAuth 2.0 (Google/MS/Apple), JWT issuance, MFA, session management |
| **user-service** | 3002 | PostgreSQL | User profiles, preferences, avatars |
| **org-service** | 3003 | PostgreSQL | Organization CRUD, tenant provisioning, member management |
| **project-service** | 3004 | PostgreSQL | Project CRUD, metadata, platform config (Web/Mobile) |
| **rbac-service** | 3005 | PostgreSQL + Redis | Role/permission management, policy evaluation (OPA) |

### 2.2 Audit Services

| Service | Port | Database | Responsibility |
|---------|------|----------|---------------|
| **vuln-scanner-service** | 3010 | PostgreSQL + MongoDB | SAST, DAST, SCA scanning orchestration |
| **owasp-audit-service** | 3011 | PostgreSQL + MongoDB | OWASP Top 10 (Web + Mobile) compliance checks |
| **pentest-service** | 3012 | PostgreSQL + MongoDB | Automated pentest workflows, manual request mgmt |
| **loadtest-service** | 3013 | ClickHouse + Redis | Load/performance test orchestration, metrics collection |
| **codereview-service** | 3014 | PostgreSQL + MongoDB | Automated code review, complexity analysis |
| **seo-audit-service** | 3015 | PostgreSQL | SEO scoring, CWV analysis, schema validation |
| **devops-audit-service** | 3016 | PostgreSQL + MongoDB | CI/CD audit, IaC scan, financial compliance checks |
| **dep-scanner-service** | 3017 | PostgreSQL | Dependency vulnerability scan, update suggestions |

### 2.3 Platform Services

| Service | Port | Database | Responsibility |
|---------|------|----------|---------------|
| **notification-service** | 3020 | Redis + PostgreSQL | Email, Slack, Teams, in-app push notifications |
| **report-service** | 3021 | PostgreSQL + MinIO | PDF/DOCX report generation, template management |
| **billing-service** | 3022 | PostgreSQL | Subscription plans, usage metering, invoicing (Stripe) |
| **analytics-service** | 3023 | ClickHouse | Dashboard metrics, trend analysis, heatmaps |
| **file-storage-service** | 3024 | MinIO/S3 | Artifact storage, scan results, uploaded files |
| **scheduler-service** | 3025 | Redis + PostgreSQL | Cron-based audit scheduling, recurring jobs |
| **fde-service** | 3026 | PostgreSQL | FDE request workflow, engineer assignment, SLA tracking |

### 2.4 Infrastructure Services

| Service | Port | Purpose |
|---------|------|---------|
| **api-gateway** | 443/80 | Request routing, rate limiting, JWT validation |
| **service-registry** | 8500 | Service discovery (Consul) |
| **config-server** | 8888 | Centralized configuration management |
| **log-aggregator** | 9200 | Centralized logging (ELK/Loki) |
| **trace-collector** | 4317 | Distributed tracing (OpenTelemetry → Jaeger) |
| **metrics-server** | 9090 | Metrics collection (Prometheus → Grafana) |

---

## 3. Service Communication Patterns

### 3.1 Synchronous (REST/gRPC)

```mermaid
graph LR
    subgraph "Synchronous Calls"
        A["API Gateway"] -->|REST| B["auth-service"]
        A -->|REST| C["org-service"]
        A -->|REST| D["project-service"]
        C -->|gRPC| E["rbac-service"]
        D -->|gRPC| E
        D -->|gRPC| F["vuln-scanner-service"]
    end
```

**Rules:**
- Client → Service: Always REST via API Gateway
- Service → Service (real-time): gRPC with mTLS
- Timeout: 30 seconds (default), 5 minutes (scan initiation)
- Retry: 3 attempts with exponential backoff

### 3.2 Asynchronous (Message Bus)

```mermaid
graph LR
    subgraph "Event-Driven Flows"
        A["project-service"] -->|project.created| B["Message Bus"]
        B -->|project.created| C["vuln-scanner-service"]
        B -->|project.created| D["analytics-service"]
        
        E["vuln-scanner-service"] -->|scan.completed| B
        B -->|scan.completed| F["report-service"]
        B -->|scan.completed| G["notification-service"]
        B -->|scan.completed| H["analytics-service"]
    end
```

**Event Topics:**

| Topic | Publisher | Subscribers |
|-------|----------|-------------|
| `org.created` | org-service | billing, analytics |
| `org.member.added` | org-service | notification, rbac |
| `project.created` | project-service | analytics, scheduler |
| `project.deleted` | project-service | all audit services, analytics |
| `audit.scan.requested` | project-service | vuln-scanner, owasp-audit, etc. |
| `audit.scan.started` | audit services | analytics, notification |
| `audit.scan.completed` | audit services | report, notification, analytics |
| `audit.finding.created` | audit services | notification, analytics |
| `audit.finding.resolved` | project-service | analytics |
| `report.generated` | report-service | notification, file-storage |
| `fde.request.submitted` | fde-service | notification (admin) |
| `fde.request.approved` | fde-service | notification, rbac |
| `fde.request.completed` | fde-service | rbac (revoke access) |
| `dep.vulnerability.found` | dep-scanner | notification, analytics |
| `billing.subscription.changed` | billing | org-service, analytics |

---

## 4. Multi-Tenant Architecture

### 4.1 Isolation Strategy

SystemAudit implements a **hybrid isolation model** combining logical isolation (shared infrastructure) with cryptographic separation (per-tenant encryption keys).

```
┌─────────────────────────────────────────────────────────────────┐
│                    ISOLATION LAYERS                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Layer 1: API Gateway          → Tenant routing from JWT        │
│  Layer 2: Service Layer        → tenant_id injected in context  │
│  Layer 3: Database Layer       → Row-Level Security (RLS)       │
│  Layer 4: Encryption           → Per-tenant encryption keys     │
│  Layer 5: Network              → K8s Network Policies           │
│  Layer 6: Audit Trail          → Immutable cross-tenant logging │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 4.2 Database Row-Level Security (PostgreSQL)

```sql
-- Enable RLS on all tenant-scoped tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own org's projects
CREATE POLICY tenant_isolation_policy ON projects
  USING (org_id = current_setting('app.current_org_id')::UUID);

-- Set tenant context at connection level (from JWT)
SET app.current_org_id = '<org_id_from_jwt>';
```

### 4.3 Tenant Context Propagation

```
Client Request
    → API Gateway (extract tenant_id from JWT)
    → X-Tenant-ID header injected
    → Service receives request
    → Middleware sets DB session context
    → PostgreSQL RLS enforces isolation
    → Response filtered to tenant data only
```

---

## 5. Data Architecture

### 5.1 Database Strategy

| Database | Purpose | Data Types |
|----------|---------|-----------|
| **PostgreSQL 16** | Primary transactional store | Users, orgs, projects, configs, RBAC |
| **MongoDB 7** | Document store for flexible schemas | Audit findings, scan reports, OWASP evidence |
| **Redis 7** | Caching, sessions, rate limiting | JWT blacklist, session data, scan status |
| **ClickHouse** | Analytics and time-series data | Metrics, trends, performance test results |
| **Elasticsearch 8** | Full-text search and log aggregation | Audit logs, finding search, log queries |
| **MinIO/S3** | Object storage | Reports (PDF), scan artifacts, uploaded files |

### 5.2 Core Entity Relationship

```mermaid
erDiagram
    ORGANIZATION ||--o{ USER_ORG_ROLE : has
    USER ||--o{ USER_ORG_ROLE : belongs_to
    ORGANIZATION ||--o{ PROJECT : owns
    PROJECT ||--o{ AUDIT_RUN : has
    AUDIT_RUN ||--o{ FINDING : produces
    FINDING ||--o{ RECOMMENDATION : has
    PROJECT ||--o{ DEPENDENCY : has
    ORGANIZATION ||--o{ FDE_REQUEST : submits
    FDE_REQUEST ||--o{ FDE_ASSIGNMENT : creates
    USER ||--o{ FDE_ASSIGNMENT : assigned_to
    PROJECT ||--o{ AUDIT_SCHEDULE : has
    AUDIT_RUN ||--o{ REPORT : generates

    ORGANIZATION {
        uuid id PK
        string name
        string slug
        string plan_tier
        jsonb settings
        timestamp created_at
        timestamp updated_at
    }

    USER {
        uuid id PK
        string email
        string name
        string avatar_url
        string auth_provider
        string auth_provider_id
        boolean mfa_enabled
        timestamp created_at
    }

    USER_ORG_ROLE {
        uuid id PK
        uuid user_id FK
        uuid org_id FK
        enum role
        timestamp joined_at
    }

    PROJECT {
        uuid id PK
        uuid org_id FK
        string name
        enum platform
        string url
        string repo_url
        jsonb config
        enum status
        timestamp created_at
    }

    AUDIT_RUN {
        uuid id PK
        uuid project_id FK
        uuid org_id FK
        enum audit_type
        enum status
        jsonb config
        jsonb summary
        timestamp started_at
        timestamp completed_at
    }

    FINDING {
        uuid id PK
        uuid audit_run_id FK
        uuid project_id FK
        uuid org_id FK
        enum severity
        enum category
        string title
        text description
        jsonb evidence
        enum status
        float cvss_score
        timestamp created_at
    }

    RECOMMENDATION {
        uuid id PK
        uuid finding_id FK
        string title
        text description
        text code_example
        enum effort
        enum priority
    }

    DEPENDENCY {
        uuid id PK
        uuid project_id FK
        string name
        string current_version
        string latest_version
        enum risk_level
        string license
        jsonb vulnerabilities
        boolean is_outdated
    }

    FDE_REQUEST {
        uuid id PK
        uuid org_id FK
        uuid project_id FK
        enum status
        text scope_description
        jsonb requirements
        timestamp requested_at
        timestamp approved_at
    }

    FDE_ASSIGNMENT {
        uuid id PK
        uuid fde_request_id FK
        uuid user_id FK
        uuid project_id FK
        timestamp start_date
        timestamp end_date
        enum status
    }

    AUDIT_SCHEDULE {
        uuid id PK
        uuid project_id FK
        uuid org_id FK
        string cron_expression
        jsonb audit_types
        boolean is_active
        timestamp next_run_at
    }

    REPORT {
        uuid id PK
        uuid audit_run_id FK
        uuid org_id FK
        enum report_type
        string file_url
        enum format
        jsonb metadata
        timestamp generated_at
    }
```

### 5.3 MongoDB Document Schemas

#### Audit Finding Detail (MongoDB)
```json
{
  "_id": "ObjectId",
  "finding_id": "uuid (FK to PostgreSQL)",
  "org_id": "uuid",
  "project_id": "uuid",
  "audit_type": "owasp_web | owasp_mobile | vuln_scan | pentest | code_review | seo | devops",
  "owasp_category": "A01:2025",
  "evidence": {
    "request": { "method": "GET", "url": "/api/users/123", "headers": {} },
    "response": { "status": 200, "body": "..." },
    "screenshot_url": "s3://...",
    "code_snippet": { "file": "src/auth.ts", "line": 42, "content": "..." }
  },
  "reproduction_steps": ["Step 1", "Step 2"],
  "affected_components": ["API Gateway", "Auth Module"],
  "references": ["https://cwe.mitre.org/data/definitions/285.html"],
  "remediation": {
    "description": "Implement proper access control checks...",
    "code_fix": "// Suggested fix...",
    "effort_hours": 4,
    "priority": "critical"
  },
  "metadata": {
    "scanner": "zap",
    "scanner_version": "2.14",
    "confidence": 0.95
  },
  "created_at": "ISODate",
  "updated_at": "ISODate"
}
```

---

## 6. Authentication & Authorization Architecture

### 6.1 OAuth 2.0 + Social Login Flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client App
    participant AG as API Gateway
    participant AS as Auth Service
    participant IdP as Identity Provider (Google/MS/Apple)
    participant US as User Service
    participant OS as Org Service

    U->>C: Click "Sign in with Google"
    C->>AS: GET /auth/google/redirect
    AS->>IdP: Redirect to Google OAuth
    IdP->>U: Show consent screen
    U->>IdP: Grant consent
    IdP->>AS: Callback with auth code
    AS->>IdP: Exchange code for tokens
    IdP->>AS: Access token + ID token
    AS->>US: Upsert user (email, name, avatar)
    US->>AS: User record
    AS->>OS: Get user's org memberships
    OS->>AS: Org list with roles
    AS->>AS: Generate JWT with claims
    Note over AS: JWT Claims: { sub, email, org_id, role, permissions }
    AS->>C: Set HTTP-only cookie + refresh token
    C->>U: Redirect to dashboard
```

### 6.2 JWT Token Structure

```json
{
  "header": {
    "alg": "RS256",
    "typ": "JWT",
    "kid": "key-2026-08"
  },
  "payload": {
    "sub": "user-uuid",
    "email": "user@org1.com",
    "name": "Vinay Kumar",
    "org_id": "org1-uuid",
    "org_slug": "org1",
    "role": "org_admin",
    "permissions": ["project:read", "project:write", "audit:run", "report:export"],
    "plan": "enterprise",
    "iat": 1724677539,
    "exp": 1724681139,
    "iss": "systemaudit.devlupsoft.com",
    "aud": "systemaudit-api"
  }
}
```

### 6.3 RBAC Permission Matrix

| Permission | Super Admin | Org Admin | Project Manager | Developer | Auditor | FDE |
|-----------|:-----------:|:---------:|:---------------:|:---------:|:-------:|:---:|
| `org:create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `org:manage` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `org:member:invite` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `org:member:remove` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `org:billing:manage` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `project:create` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| `project:read` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅* |
| `project:update` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| `project:delete` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `audit:run` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| `audit:read` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅* |
| `audit:schedule` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| `finding:read` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅* |
| `finding:update_status` | ✅ | ✅ | ✅ | ✅ | ❌ | ✅* |
| `report:generate` | ✅ | ✅ | ✅ | ❌ | ✅ | ❌ |
| `report:export` | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| `fde:request` | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| `fde:approve` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `dep:view` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅* |
| `dep:update_suggest` | ✅ | ✅ | ✅ | ✅ | ❌ | ✅* |
| `platform:admin` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

> *\* FDE access is scoped to assigned projects only*

---

## 7. API Gateway Architecture

### 7.1 Gateway Responsibilities

```
┌─────────────────────────────────────────────────────────────┐
│                      API GATEWAY                            │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ 1. TLS Termination                                   │   │
│  │ 2. Rate Limiting (per tenant, per endpoint)          │   │
│  │ 3. JWT Validation (RS256, JWKS rotation)             │   │
│  │ 4. Tenant ID Extraction & Header Injection           │   │
│  │ 5. Request/Response Transformation                   │   │
│  │ 6. Load Balancing (round-robin, least-conn)          │   │
│  │ 7. Circuit Breaking (per upstream service)           │   │
│  │ 8. API Versioning (v1, v2)                           │   │
│  │ 9. CORS Management                                   │   │
│  │ 10. Request Logging & Tracing (OpenTelemetry)        │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 7.2 API Route Structure

```
Base URL: https://api.systemaudit.devlupsoft.com

/api/v1/
├── /auth/
│   ├── POST   /register
│   ├── POST   /login
│   ├── POST   /logout
│   ├── POST   /refresh
│   ├── GET    /google/redirect
│   ├── GET    /google/callback
│   ├── GET    /microsoft/redirect
│   ├── GET    /microsoft/callback
│   ├── GET    /apple/redirect
│   ├── GET    /apple/callback
│   └── POST   /mfa/verify
│
├── /users/
│   ├── GET    /me
│   ├── PATCH  /me
│   └── GET    /me/organizations
│
├── /organizations/
│   ├── POST   /
│   ├── GET    /:orgId
│   ├── PATCH  /:orgId
│   ├── DELETE /:orgId
│   ├── GET    /:orgId/members
│   ├── POST   /:orgId/members/invite
│   ├── DELETE /:orgId/members/:userId
│   ├── PATCH  /:orgId/members/:userId/role
│   └── GET    /:orgId/dashboard
│
├── /organizations/:orgId/projects/
│   ├── POST   /
│   ├── GET    /
│   ├── GET    /:projectId
│   ├── PATCH  /:projectId
│   ├── DELETE /:projectId
│   └── GET    /:projectId/dashboard
│
├── /organizations/:orgId/projects/:projectId/audits/
│   ├── POST   /                          (trigger audit)
│   ├── GET    /                          (list audit runs)
│   ├── GET    /:auditRunId               (get audit run)
│   ├── GET    /:auditRunId/findings      (list findings)
│   ├── PATCH  /:auditRunId/findings/:findingId  (update status)
│   └── GET    /:auditRunId/report        (download report)
│
├── /organizations/:orgId/projects/:projectId/schedules/
│   ├── POST   /
│   ├── GET    /
│   ├── PATCH  /:scheduleId
│   └── DELETE /:scheduleId
│
├── /organizations/:orgId/projects/:projectId/dependencies/
│   ├── GET    /
│   ├── GET    /vulnerabilities
│   ├── GET    /outdated
│   └── GET    /suggestions
│
├── /organizations/:orgId/projects/:projectId/seo/
│   ├── POST   /scan
│   ├── GET    /results
│   └── GET    /trends
│
├── /organizations/:orgId/projects/:projectId/performance/
│   ├── POST   /test                     (start load test)
│   ├── GET    /tests                    (list test runs)
│   ├── GET    /tests/:testId            (get test result)
│   └── GET    /tests/:testId/metrics    (get metrics)
│
├── /organizations/:orgId/fde-requests/
│   ├── POST   /
│   ├── GET    /
│   ├── GET    /:requestId
│   └── PATCH  /:requestId               (approve/reject)
│
├── /reports/
│   ├── POST   /generate
│   ├── GET    /:reportId
│   └── GET    /:reportId/download
│
└── /admin/                               (Super Admin only)
    ├── GET    /organizations
    ├── GET    /organizations/:orgId
    ├── GET    /fde-requests
    ├── PATCH  /fde-requests/:requestId
    ├── GET    /platform/health
    └── GET    /platform/metrics
```

---

## 8. Audit Engine Architecture

### 8.1 Scan Orchestration Flow

```mermaid
sequenceDiagram
    participant PM as Project Manager
    participant PS as Project Service
    participant MB as Message Bus
    participant SO as Scan Orchestrator
    participant VS as Vuln Scanner
    participant OA as OWASP Audit
    participant RS as Report Service
    participant NS as Notification Service

    PM->>PS: POST /audits (type: full_scan)
    PS->>PS: Validate permissions
    PS->>MB: Publish audit.scan.requested
    MB->>SO: Consume audit.scan.requested
    SO->>SO: Determine scan types from config
    
    par Parallel Scans
        SO->>VS: Start SAST scan
        SO->>VS: Start DAST scan
        SO->>VS: Start SCA scan
        SO->>OA: Start OWASP check
    end
    
    VS->>MB: Publish scan.completed (SAST)
    VS->>MB: Publish scan.completed (DAST)
    VS->>MB: Publish scan.completed (SCA)
    OA->>MB: Publish scan.completed (OWASP)
    
    MB->>SO: All scans completed
    SO->>MB: Publish audit.scan.completed
    
    MB->>RS: Generate report
    RS->>RS: Compile findings into PDF
    RS->>MB: Publish report.generated
    
    MB->>NS: Send notification
    NS->>PM: Email + In-app notification
```

### 8.2 Scanner Integration Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  SCAN ORCHESTRATOR                       │
│                                                         │
│  ┌───────────────┐  ┌───────────────┐                  │
│  │ Scan Queue    │  │ Result        │                  │
│  │ Manager       │  │ Aggregator    │                  │
│  └───────┬───────┘  └───────┬───────┘                  │
│          │                  │                           │
└──────────┼──────────────────┼───────────────────────────┘
           │                  │
    ┌──────┼──────────────────┼──────┐
    │      │                  │      │
    ▼      ▼                  ▼      ▼
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│ ZAP  │ │Semgrep│ │Trivy │ │ Snyk │ │Custom│
│(DAST)│ │(SAST) │ │(SCA) │ │(SCA) │ │Rules │
└──────┘ └──────┘ └──────┘ └──────┘ └──────┘
```

**Supported Scanners (Pluggable):**

| Scanner | Type | Purpose |
|---------|------|---------|
| OWASP ZAP | DAST | Dynamic web app security testing |
| Semgrep | SAST | Static code analysis with custom rules |
| Trivy | SCA/Container | Dependency & container vulnerability scanning |
| Snyk | SCA | Software composition analysis |
| SonarQube | Code Quality | Code review, complexity, duplications |
| Lighthouse | Performance/SEO | Web performance and SEO metrics |
| k6 | Load Test | Performance and load testing |
| Nuclei | Pentest | Template-based vulnerability scanning |
| MobSF | Mobile | Mobile app binary analysis |
| Checkov | IaC | Infrastructure as Code scanning |

---

## 9. Infrastructure Architecture

### 9.1 Cloud Architecture (AWS)

```
┌─────────────────────────────────────────────────────────────┐
│                    AWS CLOUD                                 │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                   VPC                                │   │
│  │  ┌──────────────────┐  ┌──────────────────┐         │   │
│  │  │  Public Subnet   │  │  Private Subnet  │         │   │
│  │  │  ┌────────────┐  │  │  ┌────────────┐  │         │   │
│  │  │  │ ALB        │  │  │  │ EKS Cluster│  │         │   │
│  │  │  │ (Gateway)  │  │  │  │ (Services) │  │         │   │
│  │  │  └────────────┘  │  │  └────────────┘  │         │   │
│  │  │  ┌────────────┐  │  │  ┌────────────┐  │         │   │
│  │  │  │ CloudFront │  │  │  │ RDS        │  │         │   │
│  │  │  │ (CDN)      │  │  │  │ (PostgreSQL│  │         │   │
│  │  │  └────────────┘  │  │  └────────────┘  │         │   │
│  │  │                  │  │  ┌────────────┐  │         │   │
│  │  │                  │  │  │ ElastiCache│  │         │   │
│  │  │                  │  │  │ (Redis)    │  │         │   │
│  │  │                  │  │  └────────────┘  │         │   │
│  │  │                  │  │  ┌────────────┐  │         │   │
│  │  │                  │  │  │ DocumentDB │  │         │   │
│  │  │                  │  │  │ (MongoDB)  │  │         │   │
│  │  │                  │  │  └────────────┘  │         │   │
│  │  │                  │  │  ┌────────────┐  │         │   │
│  │  │                  │  │  │ S3         │  │         │   │
│  │  │                  │  │  │ (Storage)  │  │         │   │
│  │  │                  │  │  └────────────┘  │         │   │
│  │  └──────────────────┘  └──────────────────┘         │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐           │
│  │ Route 53   │  │ ACM        │  │ KMS        │           │
│  │ (DNS)      │  │ (TLS Certs)│  │ (Encrypt)  │           │
│  └────────────┘  └────────────┘  └────────────┘           │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐           │
│  │ SQS/SNS    │  │ CloudWatch │  │ IAM        │           │
│  │ (Messaging)│  │ (Logs)     │  │ (Access)   │           │
│  └────────────┘  └────────────┘  └────────────┘           │
└─────────────────────────────────────────────────────────────┘
```

### 9.2 Kubernetes Cluster Layout

```
Namespace: systemaudit-core
├── auth-service (2-4 replicas)
├── user-service (2-3 replicas)
├── org-service (2-3 replicas)
├── project-service (2-4 replicas)
├── rbac-service (2-3 replicas)

Namespace: systemaudit-audit
├── vuln-scanner-service (3-10 replicas, autoscale)
├── owasp-audit-service (2-5 replicas, autoscale)
├── pentest-service (2-5 replicas, autoscale)
├── loadtest-service (2-8 replicas, autoscale)
├── codereview-service (2-5 replicas, autoscale)
├── seo-audit-service (2-4 replicas, autoscale)
├── devops-audit-service (2-4 replicas, autoscale)
├── dep-scanner-service (2-4 replicas, autoscale)

Namespace: systemaudit-platform
├── notification-service (2-3 replicas)
├── report-service (2-4 replicas)
├── billing-service (2-3 replicas)
├── analytics-service (2-4 replicas)
├── file-storage-service (2-3 replicas)
├── scheduler-service (2-3 replicas)
├── fde-service (2-3 replicas)

Namespace: systemaudit-infra
├── rabbitmq (3-node cluster)
├── redis-sentinel (3-node cluster)
├── prometheus + grafana
├── jaeger
├── elasticsearch (3-node cluster)
```

---

## 10. Observability Architecture

### 10.1 Three Pillars

```
┌───────────────────────────────────────────────────────────────┐
│                    OBSERVABILITY STACK                         │
│                                                               │
│  ┌─────────────────┐                                         │
│  │     METRICS     │  Prometheus → Grafana                   │
│  │  • Request rate │  • Per-service dashboards               │
│  │  • Latency (P99)│  • Alerting rules (PagerDuty)           │
│  │  • Error rate   │  • Tenant-level metrics                 │
│  │  • CPU/Memory   │  • Custom business metrics              │
│  └─────────────────┘                                         │
│                                                               │
│  ┌─────────────────┐                                         │
│  │      LOGS       │  Fluentd → Elasticsearch → Kibana       │
│  │  • Structured   │  • Correlation IDs                      │
│  │  • JSON format  │  • Tenant-scoped log access             │
│  │  • Levels       │  • 30-day hot, 1-year cold storage      │
│  │  • Redacted PII │  • Log-based alerting                   │
│  └─────────────────┘                                         │
│                                                               │
│  ┌─────────────────┐                                         │
│  │     TRACES      │  OpenTelemetry → Jaeger                 │
│  │  • Distributed  │  • Request flow visualization           │
│  │  • Span context │  • Bottleneck identification            │
│  │  • Baggage      │  • Service dependency map               │
│  │  • Tenant-aware │  • Performance regression detection     │
│  └─────────────────┘                                         │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

## 11. Security Architecture

### 11.1 Defense-in-Depth Layers

| Layer | Protection | Implementation |
|-------|-----------|----------------|
| **Perimeter** | DDoS, WAF | AWS Shield, CloudFront WAF |
| **Network** | Segmentation | VPC, K8s Network Policies, mTLS |
| **Transport** | Encryption in transit | TLS 1.3, mTLS for service-to-service |
| **Application** | Auth, AuthZ, input validation | JWT, OPA, Zod/Joi validation |
| **Data** | Encryption at rest | AES-256 via KMS, per-tenant keys |
| **Audit** | Immutable logging | Append-only audit log, WORM storage |
| **Supply Chain** | Dependency scanning | Trivy, Snyk, SBOM generation |

### 11.2 Zero Trust Model

```
Every request must:
1. Present a valid JWT (signed with RS256)
2. JWT must contain tenant_id claim
3. Service validates JWT locally via JWKS
4. RBAC policy evaluated via OPA
5. Database enforces RLS with tenant_id
6. All cross-service calls use mTLS
7. All actions are audit-logged
```

---

## 12. Scalability Considerations

| Component | Strategy | Target |
|-----------|----------|--------|
| **API Gateway** | Horizontal scaling behind ALB | 50,000 req/s |
| **Auth Service** | Stateless JWT, Redis for blacklist | 10,000 logins/min |
| **Scan Workers** | Auto-scaling pod pools per scan type | 1,000 concurrent scans |
| **Load Tester** | Distributed k6 workers across regions | 1M virtual users |
| **Report Engine** | Async generation with queue | 500 reports/min |
| **Database** | Read replicas, connection pooling | 100,000 QPS |
| **Message Bus** | RabbitMQ cluster with mirrored queues | 50,000 msgs/s |
| **Object Storage** | S3 with lifecycle policies | Unlimited |

---

*This architecture document defines the technical blueprint for SystemAudit. All implementation decisions must align with this architecture.*
