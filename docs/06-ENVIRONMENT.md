# SystemAudit — Environment Setup & DevOps Guide

> **Version:** 1.0  
> **Date:** 2026-08-26  
> **Author:** Businzo Technologies  
> **Status:** Draft — Pending Approval

---

## 1. Technology Stack Summary

### 1.1 Backend Services

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Node.js** | 24.x LTS | JavaScript runtime |
| **NestJS** | 11.x+ | Backend microservice framework |
| **TypeScript** | 5.x+ | Type-safe development |
| **Sequelize** | 6.x+ | ORM for PostgreSQL |
| **Mongoose** | 9.x+ | ODM for MongoDB |
| **Passport.js** | 0.7.x | Authentication strategies (Google, MS, Apple) |
| **RabbitMQ** | 4.3.x+ (RabbitMQ) | Job queue processing |
| **gRPC** | @grpc/grpc-js | Service-to-service communication |
| **OpenTelemetry** | 1.x+ | Distributed tracing and metrics |

### 1.2 Frontend Application

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.x+ | React framework (App Router) |
| **React** | 19.x+ | UI library |
| **TypeScript** | 5.x+ | Type safety |
| **Tailwind CSS** | 4.x+ | Utility-first styling |
| **Framer Motion** | 12.x+ | Animations and transitions |
| **Radix UI** | Latest | Accessible headless UI primitives |
| **Lucide Icons** | Latest | Icon library |
| **Recharts** | 2.x+ | Data visualization charts |
| **TanStack Query** | 5.x+ | Server state management |
| **Zustand** | 4.x+ | Client state management |
| **React Hook Form** | 7.x+ | Form state management |
| **Zod** | 3.x+ | Schema validation |

### 1.3 Databases

| Technology | Version | Purpose |
|-----------|---------|---------|
| **PostgreSQL** | 18.x | Primary relational database (with RLS) |
| **MongoDB** | 8.x | Audit findings document store |
| **Redis** | 9.x | Caching, sessions, job queues |
| **ClickHouse** | 26.x | Analytics and time-series data |
| **Elasticsearch** | 9.x | Full-text search and log aggregation |
| **MinIO** | Latest | S3-compatible object storage (dev/self-hosted) |

### 1.4 Message Bus

| Technology | Version | Purpose |
|-----------|---------|---------|
| **RabbitMQ** | 3.13+ | Primary message broker |
| **NATS** | 2.x (alternative) | Lightweight alternative for high-throughput |

### 1.5 Security & Scanning Tools

| Tool | Purpose | Integration |
|------|---------|-------------|
| **OWASP ZAP** | DAST (Dynamic Application Security Testing) | Docker container, API |
| **Semgrep** | SAST (Static Application Security Testing) | CLI, CI/CD |
| **Trivy** | Container/SCA vulnerability scanning | CLI, Docker |
| **Snyk** | Software Composition Analysis | API, CI/CD |
| **SonarQube** | Code quality and security analysis | Docker, API |
| **Lighthouse** | Web performance and SEO auditing | Node.js API, CLI |
| **k6** | Load and performance testing | CLI, Docker, Cloud |
| **Nuclei** | Template-based vulnerability scanning | CLI, Docker |
| **MobSF** | Mobile application security analysis | Docker, API |
| **Checkov** | Infrastructure as Code scanning | CLI, CI/CD |
| **Gitleaks** | Secret detection in source code | CLI, CI/CD |

### 1.6 Infrastructure & DevOps

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Docker** | 25.x+ | Containerization |
| **Docker Compose** | 2.x+ | Local multi-container orchestration |
| **Kubernetes** | 1.29+ | Production container orchestration |
| **Helm** | 3.x+ | Kubernetes package management |
| **Terraform** | 1.7+ | Infrastructure as Code |
| **AWS** | N/A | Cloud provider (EKS, RDS, ElastiCache, S3, SQS) |
| **GitHub Actions** | N/A | CI/CD pipeline |
| **Nginx** | 1.25+ | Reverse proxy (dev) |
| **Kong** | 3.x+ | API Gateway (production) |
| **Consul** | 1.18+ | Service discovery |
| **Vault** | 1.15+ | Secrets management |

### 1.7 Observability

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Prometheus** | 2.x+ | Metrics collection |
| **Grafana** | 10.x+ | Metrics visualization and dashboards |
| **Jaeger** | 1.x+ | Distributed tracing |
| **Fluentd** | 1.x+ | Log forwarding |
| **Kibana** | 8.x+ | Log visualization |
| **PagerDuty** | N/A | Incident alerting |

### 1.8 Quality & Testing

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Jest** | 29.x+ | Unit and integration testing |
| **Playwright** | 1.x+ | End-to-end testing |
| **Supertest** | 6.x+ | HTTP assertion testing |
| **ESLint** | 8.x+ | Code linting |
| **Prettier** | 3.x+ | Code formatting |
| **Husky** | 9.x+ | Git hooks |
| **lint-staged** | 15.x+ | Pre-commit linting |
| **Commitlint** | 18.x+ | Commit message validation |

---

## 2. Repository Structure

### 2.1 Monorepo Layout (Nx / Turborepo)

```
systemaudit/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                    # Lint, test, build
│   │   ├── cd-staging.yml            # Deploy to staging
│   │   ├── cd-production.yml         # Deploy to production
│   │   ├── security-scan.yml         # Dependency + container scan
│   │   └── pr-check.yml              # PR validation
│   ├── CODEOWNERS
│   └── pull_request_template.md
│
├── apps/
│   ├── web/                          # Next.js frontend (user-facing)
│   │   ├── src/
│   │   │   ├── app/                  # App Router pages
│   │   │   │   ├── (auth)/           # Login, register, reset
│   │   │   │   ├── (dashboard)/      # Authenticated dashboard
│   │   │   │   │   ├── layout.tsx
│   │   │   │   │   ├── page.tsx      # Dashboard home
│   │   │   │   │   ├── projects/
│   │   │   │   │   ├── audits/
│   │   │   │   │   ├── findings/
│   │   │   │   │   ├── owasp/
│   │   │   │   │   ├── dependencies/
│   │   │   │   │   ├── seo/
│   │   │   │   │   ├── performance/
│   │   │   │   │   ├── devops/
│   │   │   │   │   ├── team/
│   │   │   │   │   ├── fde/
│   │   │   │   │   ├── reports/
│   │   │   │   │   ├── settings/
│   │   │   │   │   └── billing/
│   │   │   │   └── api/              # BFF API routes
│   │   │   ├── components/
│   │   │   │   ├── ui/               # Base components (Button, Badge, etc.)
│   │   │   │   ├── layout/           # Sidebar, Header, Footer
│   │   │   │   ├── charts/           # Chart components
│   │   │   │   ├── audit/            # Audit-specific components
│   │   │   │   ├── findings/         # Finding cards, tables
│   │   │   │   └── shared/           # Cross-cutting components
│   │   │   ├── lib/
│   │   │   │   ├── api/              # API client (Axios/fetch)
│   │   │   │   ├── auth/             # Auth utilities
│   │   │   │   ├── hooks/            # Custom hooks
│   │   │   │   ├── stores/           # Zustand stores
│   │   │   │   └── utils/            # Utility functions
│   │   │   ├── types/                # TypeScript types
│   │   │   └── styles/               # Global CSS, design tokens
│   │   ├── public/
│   │   ├── next.config.js
│   │   ├── tailwind.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── admin/                        # Admin panel (Super Admin)
│   │   └── ... (similar structure)
│   │
│   └── cli/                          # CLI tool
│       ├── src/
│       │   ├── commands/
│       │   └── index.ts
│       └── package.json
│
├── services/
│   ├── auth-service/                 # Authentication & OAuth
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── config/
│   │   │   │   └── configuration.ts
│   │   │   ├── common/
│   │   │   │   ├── guards/
│   │   │   │   ├── interceptors/
│   │   │   │   ├── filters/
│   │   │   │   └── decorators/
│   │   │   ├── modules/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── auth.module.ts
│   │   │   │   │   ├── auth.controller.ts
│   │   │   │   │   ├── auth.service.ts
│   │   │   │   │   ├── strategies/
│   │   │   │   │   │   ├── google.strategy.ts
│   │   │   │   │   │   ├── microsoft.strategy.ts
│   │   │   │   │   │   ├── apple.strategy.ts
│   │   │   │   │   │   ├── local.strategy.ts
│   │   │   │   │   │   └── jwt.strategy.ts
│   │   │   │   │   ├── dto/
│   │   │   │   │   └── interfaces/
│   │   │   │   ├── mfa/
│   │   │   │   │   ├── mfa.module.ts
│   │   │   │   │   ├── mfa.service.ts
│   │   │   │   │   └── mfa.controller.ts
│   │   │   │   └── token/
│   │   │   │       ├── token.service.ts
│   │   │   │       └── token.module.ts
│   │   │   └── health/
│   │   ├── test/
│   │   ├── prisma/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── user-service/                 # User profiles
│   ├── org-service/                  # Organization management
│   ├── project-service/              # Project management
│   ├── rbac-service/                 # RBAC & permissions (OPA)
│   ├── vuln-scanner-service/         # Security vulnerability scanning
│   ├── owasp-audit-service/          # OWASP compliance
│   ├── pentest-service/              # Penetration testing
│   ├── loadtest-service/             # Load & performance testing
│   ├── codereview-service/           # Code review analysis
│   ├── seo-audit-service/            # SEO auditing
│   ├── devops-audit-service/         # DevOps & financial compliance
│   ├── dep-scanner-service/          # Dependency scanning
│   ├── notification-service/         # Notifications
│   ├── report-service/               # Report generation
│   ├── billing-service/              # Billing & subscriptions
│   ├── analytics-service/            # Analytics & metrics
│   ├── file-storage-service/         # File/artifact storage
│   ├── scheduler-service/            # Cron & scheduling
│   └── fde-service/                  # FDE request management
│
├── packages/
│   ├── shared-types/                 # Shared TypeScript types
│   │   ├── src/
│   │   │   ├── auth.types.ts
│   │   │   ├── org.types.ts
│   │   │   ├── project.types.ts
│   │   │   ├── audit.types.ts
│   │   │   ├── finding.types.ts
│   │   │   └── index.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── shared-utils/                 # Shared utilities
│   │   ├── src/
│   │   │   ├── logger.ts
│   │   │   ├── crypto.ts
│   │   │   ├── validators.ts
│   │   │   └── constants.ts
│   │   └── package.json
│   │
│   ├── shared-config/                # Shared configurations
│   │   ├── eslint/
│   │   ├── tsconfig/
│   │   ├── jest/
│   │   └── prettier/
│   │
│   ├── proto/                        # gRPC protobuf definitions
│   │   ├── auth.proto
│   │   ├── rbac.proto
│   │   ├── audit.proto
│   │   └── report.proto
│   │
│   └── event-schemas/                # Event bus message schemas
│       ├── src/
│       │   ├── audit.events.ts
│       │   ├── org.events.ts
│       │   ├── project.events.ts
│       │   └── notification.events.ts
│       └── package.json
│
├── infra/
│   ├── docker/
│   │   ├── docker-compose.yml        # Full stack local development
│   │   ├── docker-compose.deps.yml   # Dependencies only (DB, Redis, etc.)
│   │   ├── docker-compose.test.yml   # Test environment
│   │   └── services/
│   │       ├── auth-service.Dockerfile
│   │       ├── vuln-scanner.Dockerfile
│   │       └── ... (one per service)
│   │
│   ├── k8s/
│   │   ├── base/                     # Base Kubernetes manifests
│   │   │   ├── namespaces.yaml
│   │   │   ├── network-policies.yaml
│   │   │   └── services/
│   │   │       ├── auth-service/
│   │   │       │   ├── deployment.yaml
│   │   │       │   ├── service.yaml
│   │   │       │   ├── hpa.yaml
│   │   │       │   └── configmap.yaml
│   │   │       └── ... (one per service)
│   │   ├── overlays/
│   │   │   ├── dev/
│   │   │   ├── staging/
│   │   │   └── production/
│   │   └── helm/
│   │       └── systemaudit/
│   │           ├── Chart.yaml
│   │           ├── values.yaml
│   │           ├── values-staging.yaml
│   │           ├── values-production.yaml
│   │           └── templates/
│   │
│   ├── terraform/
│   │   ├── modules/
│   │   │   ├── vpc/
│   │   │   ├── eks/
│   │   │   ├── rds/
│   │   │   ├── elasticache/
│   │   │   ├── s3/
│   │   │   ├── documentdb/
│   │   │   └── monitoring/
│   │   ├── environments/
│   │   │   ├── dev/
│   │   │   ├── staging/
│   │   │   └── production/
│   │   └── backend.tf
│   │
│   └── scripts/
│       ├── setup-local.sh            # One-command local setup
│       ├── seed-db.sh                # Seed development data
│       ├── run-migrations.sh         # Run all service migrations
│       └── health-check.sh           # Check all services
│
├── docs/
│   ├── 01-PRD.md
│   ├── 02-ARCHITECTURE.md
│   ├── 03-RULES.md
│   ├── 04-PHASES.md
│   ├── 05-DESIGN.md
│   ├── 06-ENVIRONMENT.md
│   ├── api/                          # OpenAPI specs
│   │   ├── auth-service.yaml
│   │   ├── org-service.yaml
│   │   └── ... (one per service)
│   ├── adr/                          # Architecture Decision Records
│   │   └── 001-monorepo-structure.md
│   └── runbooks/                     # Operational runbooks
│       ├── deployment.md
│       ├── incident-response.md
│       └── database-migration.md
│
├── .agents/                          # AI agent configuration
│   └── AGENTS.md
│
├── nx.json                           # Nx workspace config
├── package.json                      # Root package.json
├── tsconfig.base.json                # Base TypeScript config
├── .eslintrc.json                    # Root ESLint config
├── .prettierrc                       # Prettier config
├── .gitignore
├── .env.example                      # Example environment variables
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## 3. Local Development Environment

### 3.1 Prerequisites

```bash
# Required tools
node --version          # v22.x+
npm --version           # v10.x+
docker --version        # v25.x+
docker compose version  # v2.x+
git --version           # v2.40+

# Recommended tools
brew install jq yq helm terraform kubectl k6
```

### 3.2 One-Command Setup

```bash
# Clone the repository
git clone git@github.com:DevlupSoft/systemaudit.git
cd systemaudit

# Run the setup script
chmod +x infra/scripts/setup-local.sh
./infra/scripts/setup-local.sh
```

### 3.3 Setup Script (`setup-local.sh`)

```bash
#!/bin/bash
set -euo pipefail

echo "🛡️  SystemAudit — Local Development Setup"
echo "==========================================="

# 1. Check prerequisites
echo "📋 Checking prerequisites..."
command -v node >/dev/null 2>&1 || { echo "❌ Node.js not found. Install v22+"; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "❌ Docker not found."; exit 1; }
command -v docker compose >/dev/null 2>&1 || { echo "❌ Docker Compose not found."; exit 1; }

# 2. Install dependencies
echo "📦 Installing dependencies..."
npm install

# 3. Copy environment files
echo "🔐 Setting up environment files..."
for service in services/*/; do
  if [ -f "$service/.env.example" ]; then
    cp -n "$service/.env.example" "$service/.env.local" 2>/dev/null || true
  fi
done
cp -n .env.example .env.local 2>/dev/null || true

# 4. Start infrastructure dependencies
echo "🐳 Starting infrastructure (PostgreSQL, MongoDB, Redis, RabbitMQ)..."
docker compose -f infra/docker/docker-compose.deps.yml up -d

# 5. Wait for services to be ready
echo "⏳ Waiting for databases to be ready..."
sleep 10

# 6. Run database migrations
echo "🗄️  Running database migrations..."
npm run db:migrate:all

# 7. Seed development data
echo "🌱 Seeding development data..."
npm run db:seed

# 8. Generate Prisma clients
echo "🔧 Generating Prisma clients..."
npm run prisma:generate:all

echo ""
echo "✅ Setup complete! Start developing with:"
echo "   npm run dev           # Start all services + web app"
echo "   npm run dev:web       # Start web app only"
echo "   npm run dev:auth      # Start auth service only"
echo ""
echo "🌐 Web App:      http://localhost:3000"
echo "📡 API Gateway:  http://localhost:8080"
echo "📊 Grafana:      http://localhost:3100"
echo "📬 RabbitMQ UI:  http://localhost:15672"
echo "🔍 Kibana:       http://localhost:5601"
```

---

## 4. Environment Variables

### 4.1 Root Environment (`.env.local`)

```bash
# ============================================
# SystemAudit — Root Environment Variables
# ============================================

# Environment
NODE_ENV=development
APP_ENV=local

# ============================================
# DATABASE
# ============================================
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=systemaudit
POSTGRES_PASSWORD=sa_dev_password_2026
POSTGRES_DB=systemaudit

MONGODB_URI=mongodb://localhost:27017/systemaudit
MONGODB_USER=systemaudit
MONGODB_PASSWORD=sa_mongo_dev_2026

REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=sa_redis_dev_2026

CLICKHOUSE_HOST=localhost
CLICKHOUSE_PORT=8123
CLICKHOUSE_USER=default
CLICKHOUSE_PASSWORD=sa_clickhouse_dev

ELASTICSEARCH_HOST=http://localhost:9200

# ============================================
# MESSAGE BUS
# ============================================
RABBITMQ_HOST=localhost
RABBITMQ_PORT=5672
RABBITMQ_USER=systemaudit
RABBITMQ_PASSWORD=sa_rabbitmq_dev
RABBITMQ_VHOST=/systemaudit

# ============================================
# AUTH — OAuth Providers
# ============================================
# Google OAuth 2.0
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback

# Microsoft Azure AD
MICROSOFT_CLIENT_ID=your-microsoft-client-id
MICROSOFT_CLIENT_SECRET=your-microsoft-client-secret
MICROSOFT_TENANT_ID=common
MICROSOFT_CALLBACK_URL=http://localhost:3000/api/auth/microsoft/callback

# Apple Sign-In
APPLE_CLIENT_ID=your-apple-client-id
APPLE_TEAM_ID=your-apple-team-id
APPLE_KEY_ID=your-apple-key-id
APPLE_PRIVATE_KEY_PATH=./certs/apple-auth-key.p8
APPLE_CALLBACK_URL=http://localhost:3000/api/auth/apple/callback

# ============================================
# AUTH — JWT
# ============================================
JWT_SECRET=your-jwt-secret-minimum-32-chars-long
JWT_ACCESS_TOKEN_EXPIRY=15m
JWT_REFRESH_TOKEN_EXPIRY=7d
JWT_ISSUER=systemaudit.devlupsoft.com
JWT_AUDIENCE=systemaudit-api

# RSA Keys for JWT (production)
# JWT_PRIVATE_KEY_PATH=./certs/jwt-private.pem
# JWT_PUBLIC_KEY_PATH=./certs/jwt-public.pem

# ============================================
# STORAGE
# ============================================
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=minioadmin
S3_BUCKET_REPORTS=systemaudit-reports
S3_BUCKET_ARTIFACTS=systemaudit-artifacts
S3_REGION=us-east-1

# ============================================
# NOTIFICATIONS
# ============================================
SENDGRID_API_KEY=your-sendgrid-api-key
SENDGRID_FROM_EMAIL=audit@devlupsoft.com
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/xxx

# ============================================
# BILLING
# ============================================
STRIPE_SECRET_KEY=sk_test_your-stripe-key
STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# ============================================
# SCANNING TOOLS
# ============================================
ZAP_API_URL=http://localhost:8090
ZAP_API_KEY=zap-api-key-dev
SEMGREP_TOKEN=your-semgrep-token
SNYK_TOKEN=your-snyk-token
SONARQUBE_URL=http://localhost:9000
SONARQUBE_TOKEN=your-sonar-token

# ============================================
# OBSERVABILITY
# ============================================
OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
OTEL_SERVICE_NAME=systemaudit
PROMETHEUS_PORT=9090
GRAFANA_PORT=3100
JAEGER_ENDPOINT=http://localhost:14268/api/traces

# ============================================
# RATE LIMITING
# ============================================
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

### 4.2 Service-Specific Variables

Each service has its own `.env.local` with service-specific config:

```bash
# services/auth-service/.env.local
SERVICE_NAME=auth-service
SERVICE_PORT=3001
DATABASE_URL=postgresql://systemaudit:sa_dev_password_2026@localhost:5432/systemaudit_auth
```

```bash
# services/vuln-scanner-service/.env.local
SERVICE_NAME=vuln-scanner-service
SERVICE_PORT=3010
DATABASE_URL=postgresql://systemaudit:sa_dev_password_2026@localhost:5432/systemaudit_scanner
SCAN_TIMEOUT_SECONDS=300
MAX_CONCURRENT_SCANS=5
```

---

## 5. Docker Compose (Local Development)

### 5.1 Dependencies Only (`docker-compose.deps.yml`)

```yaml
version: '3.9'

services:
  # ── PostgreSQL ───────────────────────────────
  postgres:
    image: postgres:16-alpine
    container_name: sa-postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: systemaudit
      POSTGRES_PASSWORD: sa_dev_password_2026
      POSTGRES_DB: systemaudit
    ports:
      - "5432:5432"
    volumes:
      - sa_postgres_data:/var/lib/postgresql/data
      - ./init-scripts/postgres:/docker-entrypoint-initdb.d
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U systemaudit"]
      interval: 10s
      timeout: 5s
      retries: 5

  # ── MongoDB ──────────────────────────────────
  mongodb:
    image: mongo:7
    container_name: sa-mongodb
    restart: unless-stopped
    environment:
      MONGO_INITDB_ROOT_USERNAME: systemaudit
      MONGO_INITDB_ROOT_PASSWORD: sa_mongo_dev_2026
    ports:
      - "27017:27017"
    volumes:
      - sa_mongodb_data:/data/db
    healthcheck:
      test: echo 'db.runCommand("ping").ok' | mongosh --quiet
      interval: 10s
      timeout: 5s
      retries: 5

  # ── Redis ────────────────────────────────────
  redis:
    image: redis:7-alpine
    container_name: sa-redis
    restart: unless-stopped
    command: redis-server --requirepass sa_redis_dev_2026
    ports:
      - "6379:6379"
    volumes:
      - sa_redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "-a", "sa_redis_dev_2026", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  # ── RabbitMQ ─────────────────────────────────
  rabbitmq:
    image: rabbitmq:3.13-management-alpine
    container_name: sa-rabbitmq
    restart: unless-stopped
    environment:
      RABBITMQ_DEFAULT_USER: systemaudit
      RABBITMQ_DEFAULT_PASS: sa_rabbitmq_dev
      RABBITMQ_DEFAULT_VHOST: /systemaudit
    ports:
      - "5672:5672"
      - "15672:15672"
    volumes:
      - sa_rabbitmq_data:/var/lib/rabbitmq
    healthcheck:
      test: rabbitmq-diagnostics -q ping
      interval: 30s
      timeout: 10s
      retries: 5

  # ── MinIO (S3-compatible storage) ────────────
  minio:
    image: minio/minio:latest
    container_name: sa-minio
    restart: unless-stopped
    command: server /data --console-address ":9001"
    environment:
      MINIO_ROOT_USER: minioadmin
      MINIO_ROOT_PASSWORD: minioadmin
    ports:
      - "9000:9000"
      - "9001:9001"
    volumes:
      - sa_minio_data:/data
    healthcheck:
      test: ["CMD", "mc", "ready", "local"]
      interval: 30s
      timeout: 10s
      retries: 5

  # ── Elasticsearch ────────────────────────────
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.13.0
    container_name: sa-elasticsearch
    restart: unless-stopped
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ports:
      - "9200:9200"
    volumes:
      - sa_elasticsearch_data:/usr/share/elasticsearch/data
    healthcheck:
      test: curl -s http://localhost:9200/_cluster/health | grep -q '"status":"green\|yellow"'
      interval: 30s
      timeout: 10s
      retries: 5

  # ── ClickHouse ───────────────────────────────
  clickhouse:
    image: clickhouse/clickhouse-server:24
    container_name: sa-clickhouse
    restart: unless-stopped
    ports:
      - "8123:8123"
      - "9009:9000"
    volumes:
      - sa_clickhouse_data:/var/lib/clickhouse
    healthcheck:
      test: wget --no-verbose --tries=1 --spider http://localhost:8123/ping
      interval: 30s
      timeout: 10s
      retries: 5

  # ── OWASP ZAP ───────────────────────────────
  zap:
    image: ghcr.io/zaproxy/zaproxy:stable
    container_name: sa-zap
    restart: unless-stopped
    command: zap.sh -daemon -host 0.0.0.0 -port 8090 -config api.key=zap-api-key-dev -config api.addrs.addr.name=.* -config api.addrs.addr.regex=true
    ports:
      - "8090:8090"

  # ── SonarQube ────────────────────────────────
  sonarqube:
    image: sonarqube:community
    container_name: sa-sonarqube
    restart: unless-stopped
    environment:
      SONAR_ES_BOOTSTRAP_CHECKS_DISABLE: true
    ports:
      - "9100:9000"
    volumes:
      - sa_sonarqube_data:/opt/sonarqube/data
      - sa_sonarqube_extensions:/opt/sonarqube/extensions
      - sa_sonarqube_logs:/opt/sonarqube/logs

volumes:
  sa_postgres_data:
  sa_mongodb_data:
  sa_redis_data:
  sa_rabbitmq_data:
  sa_minio_data:
  sa_elasticsearch_data:
  sa_clickhouse_data:
  sa_sonarqube_data:
  sa_sonarqube_extensions:
  sa_sonarqube_logs:

networks:
  default:
    name: systemaudit-network
```

---

## 6. CI/CD Pipeline

### 6.1 PR Validation (`.github/workflows/pr-check.yml`)

```yaml
name: PR Validation

on:
  pull_request:
    branches: [main, develop]

concurrency:
  group: pr-${{ github.event.pull_request.number }}
  cancel-in-progress: true

jobs:
  lint:
    name: Lint & Format
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run format:check
      - run: npx commitlint --from ${{ github.event.pull_request.base.sha }}

  test:
    name: Unit & Integration Tests
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
          POSTGRES_DB: test
        ports: ['5432:5432']
      redis:
        image: redis:7
        ports: ['6379:6379']
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run test:ci
      - run: npm run test:coverage
      - uses: codecov/codecov-action@v4

  security:
    name: Security Scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm audit --production --audit-level=high
      - uses: aquasecurity/trivy-action@master
        with:
          scan-type: fs
          severity: CRITICAL,HIGH

  build:
    name: Build Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
```

### 6.2 Deployment Pipeline

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  PR Open │───▶│  CI/CD   │───▶│ Staging  │───▶│Production│
│          │    │  Checks  │    │ Deploy   │    │ Deploy   │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
                     │                │                │
                ┌────┴────┐     ┌────┴────┐     ┌────┴────┐
                │• Lint   │     │• Auto   │     │• Manual │
                │• Test   │     │• E2E    │     │• Canary │
                │• Build  │     │• Smoke  │     │• Monitor│
                │• Scan   │     │• Perf   │     │• Rollback│
                └─────────┘     └─────────┘     └─────────┘
```

---

## 7. Development Commands

### 7.1 Root Package.json Scripts

```json
{
  "scripts": {
    "dev": "turbo run dev --parallel",
    "dev:web": "turbo run dev --filter=web",
    "dev:admin": "turbo run dev --filter=admin",
    "dev:auth": "turbo run dev --filter=auth-service",
    "dev:scanner": "turbo run dev --filter=vuln-scanner-service",
    
    "build": "turbo run build",
    "build:web": "turbo run build --filter=web",
    
    "test": "turbo run test",
    "test:ci": "turbo run test -- --ci --coverage",
    "test:e2e": "turbo run test:e2e",
    "test:coverage": "turbo run test:coverage",
    
    "lint": "turbo run lint",
    "lint:fix": "turbo run lint:fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    
    "db:migrate:all": "turbo run db:migrate",
    "db:seed": "turbo run db:seed",
    "db:reset": "turbo run db:reset",
    "prisma:generate:all": "turbo run prisma:generate",
    
    "docker:deps:up": "docker compose -f infra/docker/docker-compose.deps.yml up -d",
    "docker:deps:down": "docker compose -f infra/docker/docker-compose.deps.yml down",
    "docker:full:up": "docker compose -f infra/docker/docker-compose.yml up -d",
    "docker:full:down": "docker compose -f infra/docker/docker-compose.yml down",
    
    "clean": "turbo run clean && rm -rf node_modules",
    "typecheck": "turbo run typecheck"
  }
}
```

---

## 8. Deployment Environments

| Environment | Purpose | URL | AWS Account |
|------------|---------|-----|-------------|
| **Local** | Development | http://localhost:3000 | N/A |
| **Dev** | Integration testing | https://dev.systemaudit.devlupsoft.com | Dev account |
| **Staging** | Pre-production validation | https://staging.systemaudit.devlupsoft.com | Staging account |
| **Production** | Live platform | https://systemaudit.devlupsoft.com | Production account |

### Environment Parity

| Component | Local | Dev | Staging | Production |
|-----------|-------|-----|---------|-----------|
| PostgreSQL | Docker | RDS (t3.small) | RDS (t3.medium) | RDS (r6g.xlarge) |
| MongoDB | Docker | DocumentDB (t3.medium) | DocumentDB (r6g.large) | DocumentDB (r6g.xlarge) |
| Redis | Docker | ElastiCache (t3.micro) | ElastiCache (r6g.large) | ElastiCache (r6g.xlarge) |
| K8s | Docker Compose | EKS (t3.medium × 3) | EKS (t3.large × 3) | EKS (m6i.xlarge × 6) |
| Storage | MinIO | S3 | S3 | S3 |
| CDN | None | CloudFront | CloudFront | CloudFront |
| DNS | /etc/hosts | Route 53 | Route 53 | Route 53 |
| TLS | Self-signed | ACM | ACM | ACM |

---

## 9. Service Port Mapping

```
┌─────────────────────────────────────────────────────────────┐
│  SERVICE PORT MAP                                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  FRONTEND                                                   │
│  ├── Web App (Next.js)          → 3000                     │
│  ├── Admin Panel                → 3050                     │
│  └── Storybook                  → 6006                     │
│                                                             │
│  CORE SERVICES                                             │
│  ├── auth-service               → 3001                     │
│  ├── user-service               → 3002                     │
│  ├── org-service                → 3003                     │
│  ├── project-service            → 3004                     │
│  └── rbac-service               → 3005                     │
│                                                             │
│  AUDIT SERVICES                                            │
│  ├── vuln-scanner-service       → 3010                     │
│  ├── owasp-audit-service        → 3011                     │
│  ├── pentest-service            → 3012                     │
│  ├── loadtest-service           → 3013                     │
│  ├── codereview-service         → 3014                     │
│  ├── seo-audit-service          → 3015                     │
│  ├── devops-audit-service       → 3016                     │
│  └── dep-scanner-service        → 3017                     │
│                                                             │
│  PLATFORM SERVICES                                         │
│  ├── notification-service       → 3020                     │
│  ├── report-service             → 3021                     │
│  ├── billing-service            → 3022                     │
│  ├── analytics-service          → 3023                     │
│  ├── file-storage-service       → 3024                     │
│  ├── scheduler-service          → 3025                     │
│  └── fde-service                → 3026                     │
│                                                             │
│  INFRASTRUCTURE                                            │
│  ├── API Gateway (Kong)         → 8080 (API), 8443 (HTTPS)│
│  ├── PostgreSQL                 → 5432                     │
│  ├── MongoDB                    → 27017                    │
│  ├── Redis                      → 6379                     │
│  ├── RabbitMQ                   → 5672 (AMQP), 15672 (UI) │
│  ├── MinIO                      → 9000 (API), 9001 (UI)   │
│  ├── Elasticsearch              → 9200                     │
│  ├── ClickHouse                 → 8123                     │
│  ├── OWASP ZAP                  → 8090                     │
│  ├── SonarQube                  → 9100                     │
│  ├── Prometheus                 → 9090                     │
│  ├── Grafana                    → 3100                     │
│  ├── Jaeger                     → 16686 (UI), 4317 (OTLP) │
│  └── Kibana                     → 5601                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 10. Quick Start Guide

```bash
# 1. Clone and install
git clone git@github.com:DevlupSoft/systemaudit.git
cd systemaudit
npm install

# 2. Start infrastructure
npm run docker:deps:up

# 3. Setup environment
cp .env.example .env.local

# 4. Run migrations
npm run db:migrate:all

# 5. Seed data
npm run db:seed

# 6. Start development
npm run dev

# 7. Open in browser
open http://localhost:3000
```

---

*This environment document defines the complete technical stack and setup instructions for SystemAudit. All development must follow the tool versions and configurations specified here.*
