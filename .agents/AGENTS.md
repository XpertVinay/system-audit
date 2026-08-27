# SystemAudit — Agent Laws & Non-Invasive Audit Rules

> **Status:** MANDATORY & ACTIVE  
> **Target Audience:** AI + Human Developers & AI Coding Assistants  
> **Scope:** Workspace-Wide (`.agents/AGENTS.md`)

---

## 🏛️ LAW I: Zero-Trust & Non-Invasive Online Audit Protocol

1. **Non-Invasive First Principle**:
   - The platform MUST support complete end-to-end security, pentest, performance, SEO, and OWASP audits via **online targets** (Dev / UAT / Staging / Production URLs) and **mobile app binaries** (.apk, .aab, .ipa) **WITHOUT requiring client source code or full cloud access**.
   - Black-box (Web DAST) and Grey-box (Mobile Binary Analysis) are the default auditing modes.

2. **Domain Ownership & Scope Verification**:
   - The system MUST verify target ownership (via DNS TXT record, meta-tag, or auth-token verification) BEFORE initiating any URL scan to prevent unauthorized 3rd-party scanning.

3. **Privacy-Preserving Code Analysis**:
   - Deep source code checks (SAST, IaC, cyclomatic complexity) MUST NEVER require uploading raw client source code to the SaaS database.
   - Code audits MUST use either:
     a) **Client-Side Scanner CLI (`systemaudit-cli`)** running locally on the client's CI/CD pipeline, returning only anonymized metrics/CVE hashes.
     b) **FDE Scoped Access** where an assigned engineer works directly on client infra under NDA.

---

## 🛡️ LAW II: End-to-End Workflow Execution Rules

```
[Target URL / Mobile Binary Submission]
                 │
                 ▼
 [Domain Verification & Scope Boundary Check]
                 │
                 ▼
  [Ephemeral Container Sandbox Allocation]
                 │
                 ▼
[Automated Parallel Audit Execution Engines]
  ├── OWASP Web Top 10 (2025) & OWASP Mobile Top 10 (2024)
  ├── Automated Pentesting (BOLA, Auth Bypass, SQLi, XSS)
  ├── Load & Stress Benchmarking (Virtual User Latency Simulation)
  ├── Technical SEO & Core Web Vitals Audit
  └── Financial & Infrastructure Compliance Review
                 │
                 ▼
 [Unified Dashboard & OWASP Pass/Fail Report Generation]
                 │
                 ▼
 [FDE Fix Assignment & Automated Scoped Access Revocation]
```

1. **Ephemeral Sandboxing**:
   - All scan workers MUST run in isolated, single-use containers. Container filesystems and temporary auth tokens MUST be completely destroyed post-scan, but evidence of the scan MUST be stored in the database/filesystems.

2. **Multi-Tenant Isolation (Absolute Policy)**:
   - Every database query and API endpoint dealing with tenant data MUST derive `org_id` exclusively from the validated & verified (accordance to iat & ext with role & org_id) JWT token.
   - Cross-tenant data leaks or bypassing `org_id` check is a **CRITICAL SEVERITY** violation.

3. **OWASP Compliance Standards**:
   - Scans MUST evaluate targets against **OWASP Web Top 10 (2025)** and **OWASP Mobile Top 10 (2024)**.
   - Reports MUST output clear Pass/Fail checklist evidence and CVSS risk scores.

---

## 👩‍💻 LAW III: Forward Deployed Engineer (FDE) Protocol

1. **Principle of Least Privilege**:
   - FDE engineers assigned to remediate client findings receive access **ONLY to the specific project** requested by the Org Admin.
   - FDEs CANNOT view any other projects or data within the organization.

2. **Access Lifecycle**:
   - FDE access MUST be time-bounded and automatically revoked upon completion of the remediation engagement.
   - All FDE repository commits, platform actions, and audit fixes MUST be logged in an immutable audit trail.

---

## 🔒 LAW IV: Code Quality & Security Standards for AI & Developers

1. **Zero Hardcoded Secrets**:
   - No credentials, JWT secrets, or API keys may be committed to code or logged in stdout/files.

2. **Strict TypeScript & Constants Rules**:
   - `strict: true` must be maintained.
   - Constants MUST be stored in `/constants/<targetname>.ts` or database-backed configurations—never hardcoded inline.

3. **Structured Error Handling**:
   - Stack traces, internal database details, and internal IPs MUST NEVER be exposed to clients in API responses.
