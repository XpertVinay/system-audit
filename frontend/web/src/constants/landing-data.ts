/**
 * @file constants/landing-data.ts
 * @description Data constants for SystemAudit single-page enterprise SaaS homepage.
 * Enforces LAW IV: Zero hardcoded magic strings in components.
 */

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
}

export interface JourneyStage {
  step: number;
  id: string;
  title: string;
  inspect: string[];
  identify: string[];
  receive: string[];
  statusLabel: string;
}

export interface ComplianceFramework {
  id: string;
  name: string;
  fullName: string;
  controlsCount: number;
  coveragePercent: number;
  category: string;
  description: string;
  keyControls: string[];
}

export interface SecurityFinding {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  title: string;
  category: string;
  impact: string;
  evidence: string;
  remediation: string;
  status: 'Verified Fixed' | 'Patch Prepared' | 'Remediation Pending';
}

export interface EngineeringPrinciple {
  id: string;
  title: string;
  desc: string;
  stat: string;
  statLabel: string;
}

/** 01 — 04 Core Services */
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'security-audit',
    number: '01',
    title: 'Security Audit',
    badge: 'AppSec & Cloud Security',
    shortDesc:
      'Deep black-box & grey-box auditing of applications, API infrastructure, IAM access controls, secret exposure, and vulnerability landscapes.',
    fullDesc:
      'Our security audit suite dissects your entire attack surface — evaluate APIs for BOLA/IDOR vulnerabilities, inspect public cloud IAM roles, identify exposed secrets in CI/CD pipelines, and verify zero-trust authentication boundaries.',
    deliverables: [
      'Comprehensive Penetration Testing Report (OWASP Top 10 2025)',
      'CVE Vulnerability Scorecard & CVSS Matrix',
      'API Security & Authorization Flow Analysis',
      'Automated Remediation Script Suite & Patch PRs',
    ],
    metrics: [
      { label: 'Avg CVEs Neutralized', value: '47+' },
      { label: 'PenTest Coverage', value: '100%' },
    ],
    tags: ['OWASP Web 2025', 'BOLA / Auth', 'IAM Security', 'Pentest'],
  },
  {
    id: 'compliance-audit',
    number: '02',
    title: 'Compliance Audit',
    badge: 'Framework Readiness',
    shortDesc:
      'Assess readiness against frameworks such as SOC 2 Type II, ISO 27001, GDPR, HIPAA, PCI DSS v4.0, NIST CSF, and CIS Controls.',
    fullDesc:
      'Bridge the gap between engineering reality and auditor requirements. We automatically map system telemetry, IaC configurations, and security policies to compliance control matrices.',
    deliverables: [
      'Automated Control Coverage Matrix & Evidence Store',
      'Gap Remediation Roadmap & Policy Templates',
      'Vendor & Subprocessor Risk Register',
      'Auditor-Ready Compliance Artifact Bundle',
    ],
    metrics: [
      { label: 'Audit Time Saved', value: '75%' },
      { label: 'Control Automation', value: '92%' },
    ],
    tags: ['SOC 2 Type II', 'ISO 27001', 'HIPAA', 'PCI DSS v4.0'],
  },
  {
    id: 'devops-audit',
    number: '03',
    title: 'DevOps & Infra Audit',
    badge: 'CI/CD & Cloud Reliability',
    shortDesc:
      'Evaluate CI/CD pipelines, cloud infra, observability, Kubernetes cluster configurations, secrets management, IaC drift, and operational maturity.',
    fullDesc:
      'A robust infrastructure is the foundation of security. We audit Terraform/Pulumi IaC configurations, Docker container security, Kubernetes RBAC policies, and CI/CD secret rotation workflows.',
    deliverables: [
      'Infrastructure as Code (IaC) Drift & Security Report',
      'CI/CD Supply Chain Hardening Blueprint',
      'Kubernetes & Container Security Assessment',
      'Cloud Architecture Reliability Scorecard',
    ],
    metrics: [
      { label: 'IaC Security Score', value: '99/100' },
      { label: 'Deployment Speedup', value: '3.4x' },
    ],
    tags: ['Terraform / IaC', 'Kubernetes RBAC', 'CI/CD Supply Chain', 'Observability'],
  },
  {
    id: 'project-onboarding',
    number: '04',
    title: 'Project Onboarding',
    badge: 'Due Diligence & Handover',
    shortDesc:
      'Rapidly understand an existing technical environment, legacy codebase, architecture, infrastructure, documentation, risks, and operational processes.',
    fullDesc:
      'Taking over a legacy project or client environment? We eliminate the 3-month discovery drag with a 7-day deep audit that delivers complete architectural clarity and risk assessment.',
    deliverables: [
      '360° Technical Due Diligence Report',
      'Architectural Blueprint & Data Flow Diagrams',
      'Legacy Code Debt & Vulnerability Heatmap',
      'Day-1 Engineering Handover Playbook',
    ],
    metrics: [
      { label: 'Onboarding Time', value: '7 Days' },
      { label: 'Discovery Efficiency', value: '90%' },
    ],
    tags: ['Technical Due Diligence', 'Architecture Mapping', 'Codebase Audit', 'Handover'],
  },
];

/** Audit Journey Pipeline Stages */
export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: 1,
    id: 'discover',
    title: 'DISCOVER',
    statusLabel: 'ASSET DISCOVERY',
    inspect: ['DNS TXT & Ownership Proof', 'Cloud Edge Routers', 'Public API Endpoints', 'Git Repository Metadata'],
    identify: ['Unmapped Subdomains', 'Shadow Cloud Services', 'Exposed Test Environments', 'Dangling DNS Records'],
    receive: ['Complete Asset Inventory', 'Attack Surface Footprint', 'Scope Boundaries Matrix'],
  },
  {
    step: 2,
    id: 'map',
    title: 'MAP',
    statusLabel: 'INFRASTRUCTURE GRAPHING',
    inspect: ['IAM Roles & Trust Policies', 'VPC & Subnet Topology', 'Data Flow Paths', 'CI/CD Service Accounts'],
    identify: ['Over-privileged Service Accounts', 'Unencrypted Storage Buckets', 'Bypassed WAF Rules', 'Cross-Account Leaks'],
    receive: ['Interactive Cloud Architecture Diagram', 'Identity Dependency Tree', 'Data Lineage Map'],
  },
  {
    step: 3,
    id: 'assess',
    title: 'ASSESS',
    statusLabel: 'DYNAMIC DAST & GREY-BOX SCAN',
    inspect: ['API Authentication Flows', 'Session Token Signatures', 'Input Validation Logic', 'Secrets in Environment Envs'],
    identify: ['BOLA / Broken Object Level Auth', 'JWT Algorithm Substitution', 'SQL & Command Injection Vectors', 'Hardcoded API Keys'],
    receive: ['Raw Vulnerability Telemetry', 'CVSS Severity Rankings', 'Proof of Concept (PoC) Traces'],
  },
  {
    step: 4,
    id: 'identify',
    title: 'IDENTIFY',
    statusLabel: 'ROOT CAUSE ANALYSIS',
    inspect: ['Source Code Commit Diff Hash', 'IaC Configuration State', 'Compliance Framework Requirements', 'Business Context'],
    identify: ['Root-Cause Code Lines', 'Flawed Architectural Assumptions', 'Compliance Gap Failures', 'Business Impact Severity'],
    receive: ['Prioritized Findings Register', 'Executive Risk Brief', 'Developer Action Items'],
  },
  {
    step: 5,
    id: 'remediate',
    title: 'REMEDIATE',
    statusLabel: 'ENGINEERING GUIDANCE & FIXES',
    inspect: ['Proposed Code Fixes', 'Patched Infrastructure Code', 'Updated IAM Policy JSON', 'WAF Filter Rules'],
    identify: ['Potential Regression Risks', 'Performance Impact of Fix', 'Side Effects on Integrations'],
    receive: ['Ready-to-Merge Pull Requests', 'Remediation Code Snippets', 'FDE Co-Engineering Support'],
  },
  {
    step: 6,
    id: 'verify',
    title: 'VERIFY',
    statusLabel: 'AUTOMATED RE-TESTING',
    inspect: ['Patched API Endpoints', 'Re-scanned CI/CD Build Runs', 'Verified IAM Restrictions', 'Regression Smoke Tests'],
    identify: ['Unresolved Residual Risks', 'Newly Introduced Edge Cases'],
    receive: ['Verification Pass Report', 'Updated CVSS Scorecard', 'Verified Green Status'],
  },
  {
    step: 7,
    id: 'handover',
    title: 'HANDOVER',
    statusLabel: 'AUDIT-READY CERTIFICATION',
    inspect: ['Final Compliance Artifacts', 'Documentation Standard', 'Audit Trail Logs'],
    identify: ['Ongoing Monitoring Needs'],
    receive: ['Auditor-Ready Evidence Vault', 'SystemAudit Verification Badge', 'Continuous Security Baseline'],
  },
];

/** Compliance Frameworks */
export const COMPLIANCE_FRAMEWORKS: ComplianceFramework[] = [
  {
    id: 'soc2',
    name: 'SOC 2 Type II',
    fullName: 'System and Organization Controls 2',
    controlsCount: 114,
    coveragePercent: 98,
    category: 'Trust Services Criteria',
    description: 'Security, Availability, Processing Integrity, Confidentiality, and Privacy controls evaluation.',
    keyControls: ['Access Control (CC6.1)', 'Change Management (CC8.1)', 'Risk Assessment (CC3.2)', 'Logical Access (CC6.2)'],
  },
  {
    id: 'iso27001',
    name: 'ISO 27001:2022',
    fullName: 'Information Security Management System',
    controlsCount: 93,
    coveragePercent: 96,
    category: 'Global ISMS Standard',
    description: 'International benchmark for establishing, implementing, maintaining, and continually improving an ISMS.',
    keyControls: ['Threat Intelligence (A.5.7)', 'Cloud Services Security (A.5.23)', 'Physical Security (A.7.1)', 'Supplier Relationships (A.5.19)'],
  },
  {
    id: 'gdpr',
    name: 'GDPR',
    fullName: 'General Data Protection Regulation',
    controlsCount: 48,
    coveragePercent: 100,
    category: 'Data Privacy',
    description: 'EU regulation enforcing strict data protection, consent mechanisms, encryption, and subject rights.',
    keyControls: ['Right to Erasure (Art 17)', 'Data Encryption at Rest (Art 32)', 'Breach Notification 72h (Art 33)', 'DPIA Assessment'],
  },
  {
    id: 'hipaa',
    name: 'HIPAA Security',
    fullName: 'Health Insurance Portability and Accountability',
    controlsCount: 54,
    coveragePercent: 95,
    category: 'Healthcare Security',
    description: 'Safeguarding Protected Health Information (ePHI) across administrative, physical, and technical controls.',
    keyControls: ['Audit Controls (§164.312b)', 'Transmission Security (§164.312e)', 'Integrity Controls (§164.312c)', 'Access Authorization'],
  },
  {
    id: 'pci-dss',
    name: 'PCI DSS v4.0',
    fullName: 'Payment Card Industry Data Security Standard',
    controlsCount: 78,
    coveragePercent: 94,
    category: 'Payment Security',
    description: 'Latest payment security standard enforcing zero-trust API security, web application firewalls, and key management.',
    keyControls: ['Automated Script Management (6.4.3)', 'Multi-Factor Auth (8.4.2)', 'Targeted Risk Analysis (12.3.1)', 'Network Segmentation'],
  },
  {
    id: 'nist',
    name: 'NIST CSF 2.0',
    fullName: 'NIST Cybersecurity Framework 2.0',
    controlsCount: 106,
    coveragePercent: 97,
    category: 'US Federal & Enterprise',
    description: 'Governance, Identify, Protect, Detect, Respond, and Recover core functions for enterprise resilience.',
    keyControls: ['Governance Function (GV)', 'Asset Management (ID.AM)', 'Platform Protection (PR.AA)', 'Incident Analysis (RS.AN)'],
  },
  {
    id: 'cis',
    name: 'CIS Controls v8',
    fullName: 'Center for Internet Security Controls',
    controlsCount: 153,
    coveragePercent: 99,
    category: 'Infrastructure Hardening',
    description: 'Prioritized set of actions to safeguard organizations and infrastructure against pervasive cyber attacks.',
    keyControls: ['Inventory Enterprise Assets (01)', 'Secure Configuration (04)', 'Vulnerability Management (07)', 'Audit Log Management (08)'],
  },
];

/** Interactive Security Findings */
export const SECURITY_FINDINGS: SecurityFinding[] = [
  {
    id: 'finding-1',
    severity: 'Critical',
    title: 'Excessive IAM Roles & Wildcard Auth Policies in AWS Production',
    category: 'Identity & Access Management',
    impact:
      'Compromised API service accounts could escalate privileges to AdministratorAccess, allowing full destruction or exfiltration of production databases.',
    evidence:
      'Policy ARN: arn:aws:iam::8820194821:policy/MicroserviceExecutionPolicy\nAction: "s3:*", "dynamodb:*", "iam:*"\nResource: "*"',
    remediation:
      'Implement scoped scoping with ABAC/RBAC least-privilege JSON policies. Limit resource ARNs to specific production buckets.',
    status: 'Verified Fixed',
  },
  {
    id: 'finding-2',
    severity: 'High',
    title: 'Publicly Accessible Cloud Storage Bucket Containing Customer Backups',
    category: 'Cloud Infrastructure',
    impact:
      'Unauthenticated public web clients can list and download raw SQL dump files containing PII and encrypted password hashes.',
    evidence:
      'URL: https://prod-db-backups-2026.s3.amazonaws.com/\nHTTP Status: 200 OK (Public Read ACL enabled)',
    remediation:
      'Enable S3 Block Public Access at AWS account level. Apply KMS customer-managed key encryption and bucket policy enforcement.',
    status: 'Verified Fixed',
  },
  {
    id: 'finding-3',
    severity: 'High',
    title: 'Unrotated Production Stripe & Database Credentials in GitHub Actions',
    category: 'CI/CD Supply Chain',
    impact:
      'Leaked secrets in workflow runner logs expose live billing APIs and primary database instances to unauthorized third parties.',
    evidence:
      'Workflow: .github/workflows/deploy-prod.yml\nLog snippet: STRIPE_SECRET_KEY=sk_live_99201481... (plaintext stdout output)',
    remediation:
      'Store secrets in HashiCorp Vault or AWS Secrets Manager. Integrate automated secret scanning pre-commit hooks and mask runner variables.',
    status: 'Verified Fixed',
  },
  {
    id: 'finding-4',
    severity: 'Medium',
    title: 'Incomplete Audit Logging Coverage on API Gateway Endpoints',
    category: 'Observability & Auditing',
    impact:
      'Security incident response teams cannot reconstruct unauthorized API calls or trace lateral movement due to missing request ID correlation headers.',
    evidence:
      'Endpoint: /api/v1/user/export-data\nLogs: Request payload and client IP headers missing in CloudWatch stream.',
    remediation:
      'Enable structured JSON access logging with OpenTelemetry tracing headers across all public API routes.',
    status: 'Patch Prepared',
  },
  {
    id: 'finding-5',
    severity: 'Low',
    title: 'Outdated Node.js Runtime & Infrastructure as Code Drift',
    category: 'Infrastructure & Lifecycle',
    impact:
      'Minor security patches missing in container base image; manually changed security group rules differ from Terraform state file.',
    evidence:
      'Dockerfile: FROM node:18-alpine (EOL release)\nTerraform drift: SG-089124 has manual ingress port 22 open.',
    remediation:
      'Upgrade Docker image to Node.js 22 LTS. Execute `terraform apply` to overwrite manual drift and enforce immutable infra.',
    status: 'Verified Fixed',
  },
];

/** Engineering Principles ("Why Us") */
export const WHY_US_PRINCIPLES: EngineeringPrinciple[] = [
  {
    id: 'principle-1',
    title: 'Evidence-Driven Assessments',
    desc: 'Every finding is backed by empirical proof-of-concept evidence, network traces, and exact code location hashes — zero speculative fluff.',
    stat: '100%',
    statLabel: 'Verifiable Proof',
  },
  {
    id: 'principle-2',
    title: 'Engineering-Level Technical Depth',
    desc: 'Conducted by senior security architects, principal DevOps engineers, and distributed systems experts who write code daily.',
    stat: '15+ Yrs',
    statLabel: 'Avg Engineer Depth',
  },
  {
    id: 'principle-3',
    title: 'Business-Aware Risk Prioritization',
    desc: 'We contextualize findings against your actual revenue streams, data sensitivity, and threat models to prevent false-alarm fatigue.',
    stat: '0',
    statLabel: 'Nonsense Reports',
  },
  {
    id: 'principle-4',
    title: 'Clear Remediation Guidance',
    desc: 'We do not drop a 200-page PDF and disappear. We provide pull requests, Terraform scripts, and step-by-step engineering fixes.',
    stat: 'PR-Ready',
    statLabel: 'Code Remediation',
  },
  {
    id: 'principle-5',
    title: 'Actionable Executive & Tech Reporting',
    desc: 'Dual-layered deliverables: high-impact visual summaries for Board/VPs and granular code-level guides for core engineering teams.',
    stat: 'Dual-View',
    statLabel: 'Executive + Dev',
  },
  {
    id: 'principle-6',
    title: 'Continuous Knowledge Transfer',
    desc: 'Forward Deployed Engineers (FDEs) work alongside your team, embedding security tooling into your daily CI/CD developer workflow.',
    stat: '24/7',
    statLabel: 'FDE Collaboration',
  },
];
