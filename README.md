# SystemAudit — Enterprise Security, Compliance & Onboarding Platform

![SystemAudit Banner](https://img.shields.io/badge/Platform-SystemAudit-00ff66?style=for-the-badge&logo=shield&logoColor=050608)
![Next.js 16](https://img.shields.io/badge/Frontend-Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![NestJS](https://img.shields.io/badge/Backend-NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/Language-TypeScript_Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![OWASP Web 2025](https://img.shields.io/badge/Compliance-OWASP_Top_10_2025-00ff66?style=for-the-badge)

> **"We turn complex technical environments into secure, compliant, audit-ready, well-documented projects."**

SystemAudit is a premium enterprise security auditing, compliance readiness, DevOps infrastructure assessment, and technical project onboarding SaaS platform engineered for teams that cannot afford blind spots.

---

## 🚀 Key Features

- **Cybernetic Command Center Aesthetic**: Motion-heavy dark-first interface (`#050608`, electric green `#00ff66`, cyan, and violet highlights) with 60fps Framer Motion transitions.
- **Non-Invasive Auditing Protocol (LAW I)**: Perform complete end-to-end security DAST, mobile binary analysis (`.apk`, `.aab`, `.ipa`), and infrastructure checks without raw source code uploads.
- **Automated Compliance Coverage Engine**: Continuous mapping against **SOC 2 Type II**, **ISO 27001:2022**, **GDPR**, **HIPAA**, **PCI DSS v4.0**, **NIST CSF 2.0**, and **CIS Controls v8**.
- **Interactive Security Findings Explorer**: Real-time vulnerability telemetry with CVSS scores, business impact breakdowns, evidence code snippets, and PR-ready remediation fixes.
- **Project Onboarding & Technical Due Diligence**: Rapid 7-day discovery pipeline transforming inherited legacy codebases from chaotic unknown states into documented, secured, and ready-to-ship projects.
- **Audit Scope Configurator**: Interactive multi-step wizard for configuring audit scopes, tech stacks, and domain ownership verification.

---

## 🏛️ System Laws & Non-Invasive Audit Protocol

1. **LAW I: Zero-Trust & Non-Invasive Online Audit Protocol**:
   - Scans run against online targets (Dev / UAT / Staging / Prod) and binaries without requiring client source code or full cloud access.
   - Domain ownership verification via DNS TXT record or auth-token before scan initiation.
2. **LAW II: Ephemeral Sandboxing & Multi-Tenant Isolation**:
   - All scan workers execute in isolated single-use containers.
   - `org_id` is strictly validated from JWT tokens across every API endpoint.
3. **LAW III: Forward Deployed Engineer (FDE) Scoped Access**:
   - FDE access is time-bounded, project-scoped, and audit-logged.
4. **LAW IV: Code Quality & Security Standards**:
   - `strict: true` TypeScript compliance and zero hardcoded secrets.

---

## 🏗️ Repository Architecture

```
SystemAudit/
├── frontend/
│   └── web/                   # Next.js 16 App Router Frontend (Tailwind CSS, Framer Motion)
├── backend/
│   ├── packages/              # Shared types & utilities workspace
│   └── services/
│       ├── auth-service/      # Authentication & Google OAuth Service
│       ├── user-service/      # User Profiles & Management
│       ├── org-service/       # Organization & Tenant Management
│       ├── project-service/   # Audit Targets & Project Management
│       ├── rbac-service/      # Role-Based Access Control
│       ├── vuln-scanner-service/ # Automated Vulnerability Scanning Engine
│       ├── owasp-audit-service/  # OWASP Top 10 Compliance Evaluator
│       └── dep-scanner-service/  # Dependency & CVE Scanner
├── infra/
│   ├── docker/                # Docker Compose configurations (Dev/Services/Deps)
│   └── scripts/               # Local setup & health-check scripts
├── docs/                      # PRD, Architecture, Rules, Phases, & Design Specs
├── .agents/                   # Workspace-scoped agent laws (AGENTS.md)
├── pnpm-workspace.yaml        # Monorepo Workspace Configuration
└── docker-compose.yml         # Root Docker Compose orchestration
```

---

## 🛠️ Quick Start

### Prerequisites
- **Node.js**: `v20.0.0` or higher
- **PNPM**: `v9.0.0` or higher
- **Docker**: `v24.0.0` or higher

### Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/XpertVinay/system-audit.git
   cd SystemAudit
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Start local infrastructure (PostgreSQL, Redis, Nginx)**:
   ```bash
   pnpm infra:up
   ```

4. **Run development servers**:
   ```bash
   pnpm dev
   ```

5. **Access services**:
   - **Marketing Homepage**: `http://localhost:3000`
   - **Security Command Center**: `http://localhost:3000/dashboard`

---

## 🧪 Testing & Verification

```bash
# Run TypeScript type check across monorepo
pnpm --filter @systemaudit/web typecheck

# Build web production bundle
pnpm --filter @systemaudit/web build
```

---

## 📄 License & Attribution

Copyright © 2026 **DevlupSoft Technologies**. All rights reserved.
Built with engineering excellence for enterprise cybersecurity operations.
