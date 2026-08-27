# SystemAudit — Design System & UI Specification

> **Version:** 1.0  
> **Date:** 2026-08-26  
> **Author:** Businzo Technologies  
> **Status:** Draft — Pending Approval

---

## 1. Design Philosophy

SystemAudit's design follows a **dark-first, data-dense, security-aware** aesthetic. The interface must convey **trust, precision, and authority** — users are trusting this platform to assess the security of their applications.

### Design Principles

| Principle | Description |
|-----------|------------|
| **Clarity** | Complex audit data presented in digestible, scannable formats |
| **Trust** | Professional, polished UI that inspires confidence in audit results |
| **Density** | Maximize information display without clutter (data-rich dashboards) |
| **Action-Oriented** | Every finding has a clear next action (fix, dismiss, escalate) |
| **Accessible** | WCAG 2.2 AA — audit data must be accessible to all team members |
| **Responsive** | Mobile-first, fully functional on tablets and phones |

---

## 2. Color System

### 2.1 Brand Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `--sa-primary` | `#2563EB` | `#3B82F6` | Primary brand, CTAs, active states |
| `--sa-primary-hover` | `#1D4ED8` | `#60A5FA` | Primary hover |
| `--sa-secondary` | `#7C3AED` | `#8B5CF6` | Secondary actions, accents |
| `--sa-accent` | `#06B6D4` | `#22D3EE` | Links, interactive highlights |

### 2.2 Semantic Palette (Audit-Specific)

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `--sa-critical` | `#DC2626` | `#EF4444` | Critical severity findings |
| `--sa-critical-bg` | `#FEF2F2` | `#450A0A` | Critical severity background |
| `--sa-high` | `#EA580C` | `#F97316` | High severity findings |
| `--sa-high-bg` | `#FFF7ED` | `#431407` | High severity background |
| `--sa-medium` | `#D97706` | `#F59E0B` | Medium severity findings |
| `--sa-medium-bg` | `#FFFBEB` | `#451A03` | Medium severity background |
| `--sa-low` | `#2563EB` | `#3B82F6` | Low severity findings |
| `--sa-low-bg` | `#EFF6FF` | `#172554` | Low severity background |
| `--sa-info` | `#6B7280` | `#9CA3AF` | Informational findings |
| `--sa-info-bg` | `#F9FAFB` | `#1F2937` | Informational background |
| `--sa-pass` | `#16A34A` | `#22C55E` | Passed checks, compliant |
| `--sa-pass-bg` | `#F0FDF4` | `#052E16` | Pass background |
| `--sa-fail` | `#DC2626` | `#EF4444` | Failed checks, non-compliant |
| `--sa-fail-bg` | `#FEF2F2` | `#450A0A` | Fail background |

### 2.3 Surface Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `--sa-bg` | `#FFFFFF` | `#0B1120` | Page background |
| `--sa-bg-elevated` | `#F8FAFC` | `#111827` | Card backgrounds |
| `--sa-bg-subtle` | `#F1F5F9` | `#1E293B` | Section backgrounds |
| `--sa-bg-overlay` | `rgba(0,0,0,0.5)` | `rgba(0,0,0,0.7)` | Modal overlays |
| `--sa-border` | `#E2E8F0` | `#1E293B` | Borders, dividers |
| `--sa-border-strong` | `#CBD5E1` | `#334155` | Focused borders |
| `--sa-text` | `#0F172A` | `#F1F5F9` | Primary text |
| `--sa-text-secondary` | `#475569` | `#94A3B8` | Secondary text |
| `--sa-text-muted` | `#94A3B8` | `#64748B` | Placeholder, disabled |

---

## 3. Typography

### Font Stack

```css
/* Primary */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Code / Terminal */
font-family: 'JetBrains Mono', 'Fira Code', 'SF Mono', monospace;
```

### Type Scale

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| `display` | 3rem (48px) | 800 | 1.1 | -0.02em | Hero headings |
| `h1` | 2.25rem (36px) | 700 | 1.2 | -0.015em | Page titles |
| `h2` | 1.5rem (24px) | 600 | 1.3 | -0.01em | Section headers |
| `h3` | 1.25rem (20px) | 600 | 1.4 | -0.005em | Card titles |
| `h4` | 1rem (16px) | 600 | 1.4 | 0 | Subsection titles |
| `body-lg` | 1.125rem (18px) | 400 | 1.6 | 0 | Lead paragraphs |
| `body` | 0.875rem (14px) | 400 | 1.5 | 0 | Default body text |
| `body-sm` | 0.8125rem (13px) | 400 | 1.5 | 0 | Small body text |
| `caption` | 0.75rem (12px) | 500 | 1.4 | 0.01em | Labels, badges |
| `overline` | 0.6875rem (11px) | 600 | 1.4 | 0.05em | Overline text |
| `code` | 0.8125rem (13px) | 400 | 1.5 | 0 | Code snippets |

---

## 4. Spacing & Grid

### Spacing Scale (4px base)

```
--space-0:  0px
--space-1:  4px
--space-2:  8px
--space-3:  12px
--space-4:  16px
--space-5:  20px
--space-6:  24px
--space-8:  32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
--space-24: 96px
```

### Grid System

```
Dashboard layout: 12-column grid
Sidebar: Fixed 260px (collapsed: 64px)
Content area: Fluid with max-width 1440px
Gap: 24px (default), 16px (compact mode)
Breakpoints:
  - sm:  640px
  - md:  768px
  - lg:  1024px
  - xl:  1280px
  - 2xl: 1536px
```

---

## 5. Component Library

### 5.1 Navigation

#### Sidebar Navigation
```
┌──────────────────────────────────────────────────────┐
│ ┌──────────┐                                        │
│ │ SA Logo  │  SystemAudit                           │
│ └──────────┘                                        │
│                                                      │
│ ─── OVERVIEW ──────────────────                     │
│ 🏠 Dashboard                                        │
│ 📊 Analytics                                        │
│                                                      │
│ ─── PROJECTS ──────────────────                     │
│ 📁 All Projects                                     │
│   ├─ 🌐 Web Projects                               │
│   └─ 📱 Mobile Projects                            │
│                                                      │
│ ─── AUDIT MODULES ─────────────                    │
│ 🔒 Security Scan                                    │
│ 📋 OWASP Compliance                                │
│ 🔍 Penetration Test                                │
│ ⚡ Load & Performance                              │
│ 📝 Code Review                                      │
│ 🔎 SEO Audit                                       │
│ ⚙️ DevOps Audit                                     │
│ 📦 Dependencies                                    │
│                                                      │
│ ─── MANAGEMENT ────────────────                    │
│ 👥 Team Members                                     │
│ 📨 FDE Requests                                    │
│ 📄 Reports                                         │
│ 🔔 Notifications                                   │
│                                                      │
│ ─── SETTINGS ──────────────────                    │
│ 🏢 Organization                                    │
│ 💳 Billing                                         │
│ ⚙️ Preferences                                     │
│                                                      │
│ ─────────────────────────────                       │
│ 👤 Vinay Kumar                                      │
│    vinay@org1.com                                   │
│    [Org1] Admin                                     │
└──────────────────────────────────────────────────────┘
```

### 5.2 Dashboard Components

#### Audit Summary Cards (Top Row)
```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ 🔴 Critical     │  │ 🟠 High         │  │ 🟡 Medium       │  │ 🔵 Low          │
│                  │  │                  │  │                  │  │                  │
│     12           │  │     34           │  │     89           │  │     156          │
│   ↓ 3 from last  │  │   ↑ 5 from last  │  │   ↓ 12 from last│  │   ↓ 8 from last  │
│                  │  │                  │  │                  │  │                  │
│ [View All →]     │  │ [View All →]     │  │ [View All →]     │  │ [View All →]     │
└─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘
```

#### OWASP Compliance Scorecard
```
┌──────────────────────────────────────────────────────────────────┐
│  OWASP Top 10: 2025 Compliance                    Score: 7/10   │
│                                                                  │
│  A01: Broken Access Control      ████████████████░░░░  ✅ PASS  │
│  A02: Security Misconfiguration  ████████████████░░░░  ✅ PASS  │
│  A03: Supply Chain Failures      ████████░░░░░░░░░░░░  ❌ FAIL  │
│  A04: Cryptographic Failures     ████████████████░░░░  ✅ PASS  │
│  A05: Injection                  ████████████████████  ✅ PASS  │
│  A06: Insecure Design            ████████████░░░░░░░░  ⚠️ WARN  │
│  A07: Authentication Failures    ████████████████░░░░  ✅ PASS  │
│  A08: Integrity Failures         ████████████████░░░░  ✅ PASS  │
│  A09: Logging & Alerting         ████████░░░░░░░░░░░░  ❌ FAIL  │
│  A10: Exceptional Conditions     ████████████░░░░░░░░  ⚠️ WARN  │
│                                                                  │
│  Last audit: 2 hours ago          [Run Full Audit]  [Download]  │
└──────────────────────────────────────────────────────────────────┘
```

#### Project Cards
```
┌──────────────────────────────────────────────────────────────────┐
│  🌐 E-Commerce Platform                          [Web] [Active] │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │ Security │  │  OWASP   │  │   SEO    │  │  Deps    │        │
│  │  Score   │  │  Score   │  │  Score   │  │  Health  │        │
│  │   B+     │  │   7/10   │  │   85/100 │  │  12 ⚠️    │        │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
│                                                                  │
│  Last audit: Aug 25, 2026        [View Details]  [Run Audit]    │
│  Findings: 12 critical, 34 high, 89 medium                     │
└──────────────────────────────────────────────────────────────────┘
```

#### Findings Table
```
┌────────────────────────────────────────────────────────────────────────────────┐
│  Findings (291)           [Filter ▼]  [Sort ▼]  [Export]  [Mark Selected ▼]  │
├──────┬────────────┬──────────────────────────────┬──────────┬────────┬────────┤
│ Sev. │ Category   │ Title                        │ Status   │ OWASP  │ Age    │
├──────┼────────────┼──────────────────────────────┼──────────┼────────┼────────┤
│ 🔴   │ Injection  │ SQL Injection in /api/users  │ Open     │ A05    │ 2d     │
│ 🔴   │ Auth       │ JWT not validated on /admin   │ Open     │ A07    │ 5d     │
│ 🟠   │ Config     │ Debug mode enabled in prod   │ Fixing   │ A02    │ 1w     │
│ 🟡   │ Crypto     │ Weak TLS cipher suites       │ Open     │ A04    │ 3d     │
│ 🟡   │ Design     │ No rate limiting on login     │ Accepted │ A06    │ 2w     │
│ 🔵   │ Logging    │ Missing request ID in logs   │ Fixed    │ A09    │ 4d     │
└──────┴────────────┴──────────────────────────────┴──────────┴────────┴────────┘
│  Page 1 of 15      [← Prev]  1  2  3  ...  15  [Next →]                     │
└────────────────────────────────────────────────────────────────────────────────┘
```

### 5.3 Core UI Components

#### Severity Badge
```css
.badge-critical { background: var(--sa-critical-bg); color: var(--sa-critical); border: 1px solid var(--sa-critical); }
.badge-high     { background: var(--sa-high-bg); color: var(--sa-high); border: 1px solid var(--sa-high); }
.badge-medium   { background: var(--sa-medium-bg); color: var(--sa-medium); border: 1px solid var(--sa-medium); }
.badge-low      { background: var(--sa-low-bg); color: var(--sa-low); border: 1px solid var(--sa-low); }
.badge-info     { background: var(--sa-info-bg); color: var(--sa-info); border: 1px solid var(--sa-info); }
.badge-pass     { background: var(--sa-pass-bg); color: var(--sa-pass); border: 1px solid var(--sa-pass); }
.badge-fail     { background: var(--sa-fail-bg); color: var(--sa-fail); border: 1px solid var(--sa-fail); }
```

#### Button Variants
| Variant | Use Case | Style |
|---------|---------|-------|
| `primary` | Main actions (Run Audit, Submit) | Solid blue, white text |
| `secondary` | Secondary actions (Filter, Export) | Outlined, primary text |
| `danger` | Destructive actions (Delete, Remove) | Solid red, white text |
| `ghost` | Tertiary actions (Cancel, Back) | Transparent, text only |
| `icon` | Icon-only actions | Rounded, transparent bg |

#### Card Component
```
Radius: 12px (--radius-lg)
Border: 1px solid var(--sa-border)
Shadow: var(--shadow-sm) default, var(--shadow-md) hover
Padding: 24px
Background: var(--sa-bg-elevated)
Transition: box-shadow 200ms ease, transform 200ms ease
Hover: translateY(-1px), shadow-md
```

---

## 6. Page Layouts

### 6.1 Login Page
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                      ┌──────────────────┐                      │
│                      │   🛡️ SystemAudit  │                      │
│                      │                  │                      │
│                      │  Welcome back    │                      │
│                      │                  │                      │
│                      │ ┌──────────────┐ │                      │
│                      │ │🔵 Google     │ │                      │
│                      │ └──────────────┘ │                      │
│                      │ ┌──────────────┐ │                      │
│                      │ │🟦 Microsoft  │ │                      │
│                      │ └──────────────┘ │                      │
│                      │ ┌──────────────┐ │                      │
│                      │ │⬛ Apple      │ │                      │
│                      │ └──────────────┘ │                      │
│                      │                  │                      │
│                      │ ─── or ────────  │                      │
│                      │                  │                      │
│                      │ [Email         ] │                      │
│                      │ [Password      ] │                      │
│                      │                  │                      │
│                      │ [  Sign In  →  ] │                      │
│                      │                  │                      │
│                      │ No account?      │                      │
│                      │ Create one →     │                      │
│                      └──────────────────┘                      │
│                                                                 │
│  Background: Animated gradient mesh + floating security icons   │
└─────────────────────────────────────────────────────────────────┘
```

### 6.2 Dashboard Layout
```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ┌────────┐  SystemAudit         [🔍 Search]    [🔔 3]  [👤 Vinay]         │
│ │ LOGO   │                                                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│ │         │                                                                │
│ │  Side   │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                 │
│ │  bar    │  │Critical│ │ High   │ │ Medium │ │ Low    │                 │
│ │         │  │   12   │ │   34   │ │   89   │ │  156   │                 │
│ │  Nav    │  └────────┘ └────────┘ └────────┘ └────────┘                 │
│ │         │                                                                │
│ │  Items  │  ┌──────────────────────────┐ ┌──────────────────────┐        │
│ │         │  │ Vulnerability Trend      │ │ OWASP Scorecard      │        │
│ │         │  │ [📈 Line Chart]          │ │ [📊 Radar Chart]     │        │
│ │         │  │                          │ │                      │        │
│ │         │  └──────────────────────────┘ └──────────────────────┘        │
│ │         │                                                                │
│ │         │  ┌──────────────────────────┐ ┌──────────────────────┐        │
│ │         │  │ Recent Audits            │ │ Dependency Alerts    │        │
│ │         │  │ • Project A - 2h ago     │ │ • lodash - Critical  │        │
│ │         │  │ • Project B - 5h ago     │ │ • express - High     │        │
│ │         │  │ • Project C - 1d ago     │ │ • react - Update     │        │
│ │         │  └──────────────────────────┘ └──────────────────────┘        │
│ │         │                                                                │
│ │         │  ┌─────────────────────────────────────────────────────┐       │
│ │         │  │ Projects Overview                                   │       │
│ │         │  │ [Project cards grid - 3 columns]                    │       │
│ │         │  └─────────────────────────────────────────────────────┘       │
│ └─────────┘                                                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 6.3 Finding Detail Page
```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ← Back to Findings                                                         │
│                                                                             │
│ ┌───────────────────────────────────────────────────────────────────────┐   │
│ │ 🔴 CRITICAL  │  SQL Injection in User API Endpoint                   │   │
│ │              │  OWASP: A05:2025 - Injection  │  CVSS: 9.8           │   │
│ │              │  Status: Open  │  Found: Aug 24, 2026                │   │
│ ├───────────────────────────────────────────────────────────────────────┤   │
│ │                                                                       │   │
│ │  📝 Description                                                      │   │
│ │  The /api/v1/users endpoint is vulnerable to SQL injection via       │   │
│ │  the `search` query parameter. User-supplied input is directly       │   │
│ │  concatenated into the SQL query without parameterization.           │   │
│ │                                                                       │   │
│ │  📍 Location                                                         │   │
│ │  File: src/modules/users/users.repository.ts                        │   │
│ │  Line: 42                                                            │   │
│ │  ┌─────────────────────────────────────────────────────────┐         │   │
│ │  │  40: async searchUsers(query: string) {                │         │   │
│ │  │  41:   return this.db.query(                           │         │   │
│ │  │▶ 42:     `SELECT * FROM users WHERE name LIKE '%${query}%'`│    │   │
│ │  │  43:   );                                               │         │   │
│ │  │  44: }                                                  │         │   │
│ │  └─────────────────────────────────────────────────────────┘         │   │
│ │                                                                       │   │
│ │  🔧 Recommended Fix                                                  │   │
│ │  Use parameterized queries to prevent SQL injection:                 │   │
│ │  ┌─────────────────────────────────────────────────────────┐         │   │
│ │  │  async searchUsers(query: string) {                    │         │   │
│ │  │    return this.db.query(                               │         │   │
│ │  │      'SELECT * FROM users WHERE name LIKE $1',         │         │   │
│ │  │      [`%${query}%`]                                    │         │   │
│ │  │    );                                                   │         │   │
│ │  │  }                                                      │         │   │
│ │  └─────────────────────────────────────────────────────────┘         │   │
│ │                                                                       │   │
│ │  📚 References                                                       │   │
│ │  • CWE-89: SQL Injection                                            │   │
│ │  • OWASP A05:2025 - Injection                                       │   │
│ │  • PostgreSQL Parameterized Queries                                  │   │
│ │                                                                       │   │
│ │  ┌──────────────────────────────────────────────────────┐            │   │
│ │  │ [Mark as Fixed] [Accept Risk] [Assign to →] [Snooze]│            │   │
│ │  └──────────────────────────────────────────────────────┘            │   │
│ └───────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 7. Charts & Data Visualization

### Chart Library
- **Primary:** Recharts (React-native, composable)
- **Advanced:** D3.js (custom visualizations)
- **Real-time:** Socket.io + streaming charts

### Chart Color Palette
```
Critical series:  #EF4444
High series:      #F97316
Medium series:    #F59E0B
Low series:       #3B82F6
Info series:      #9CA3AF
Pass series:      #22C55E
Trend line:       #8B5CF6
Background grid:  #1E293B (dark), #F1F5F9 (light)
```

### Visualization Types

| Chart | Use Case |
|-------|---------|
| **Line chart** | Vulnerability trend over time |
| **Stacked bar** | Findings by severity per audit run |
| **Radar/Spider** | OWASP compliance across categories |
| **Donut** | Finding distribution by category |
| **Heatmap** | Cross-project risk matrix |
| **Gauge** | Overall security/SEO score |
| **Treemap** | Dependency tree with risk coloring |
| **Timeline** | Audit run history |

---

## 8. Iconography

### Icon Set: Lucide Icons

| Module | Icon | Context |
|--------|------|---------|
| Dashboard | `LayoutDashboard` | Sidebar nav |
| Security Scan | `ShieldAlert` | Vulnerability audit |
| OWASP | `ClipboardCheck` | Compliance checklist |
| Pentest | `Crosshair` | Penetration testing |
| Load Test | `Zap` | Performance testing |
| Code Review | `Code2` | Code analysis |
| SEO | `Search` | SEO audit |
| DevOps | `Settings` | DevOps audit |
| Dependencies | `Package` | Dependency scanning |
| Projects | `FolderKanban` | Project management |
| Team | `Users` | Member management |
| Reports | `FileText` | Report generation |
| FDE | `UserPlus` | FDE requests |
| Notifications | `Bell` | Alerts |
| Billing | `CreditCard` | Payments |
| Settings | `Settings` | Configuration |

### Severity Icons
```
Critical: AlertTriangle (filled red)
High:     AlertCircle (filled orange)
Medium:   AlertCircle (outlined yellow)
Low:      Info (outlined blue)
Info:     Info (outlined gray)
Pass:     CheckCircle2 (filled green)
Fail:     XCircle (filled red)
```

---

## 9. Animation & Motion

### Transition Durations
```css
--duration-instant: 100ms;    /* Hover states */
--duration-fast:    200ms;    /* Badges, toggles */
--duration-normal:  300ms;    /* Page transitions, cards */
--duration-slow:    500ms;    /* Complex animations */
```

### Easing Functions
```css
--ease-default:     cubic-bezier(0.4, 0, 0.2, 1);   /* Standard */
--ease-in:          cubic-bezier(0.4, 0, 1, 1);      /* Accelerate */
--ease-out:         cubic-bezier(0, 0, 0.2, 1);      /* Decelerate */
--ease-bounce:      cubic-bezier(0.34, 1.56, 0.64, 1); /* Overshoot */
```

### Key Animations

| Element | Animation | Duration | Easing |
|---------|----------|----------|--------|
| Page enter | Fade up (20px) | 300ms | ease-out |
| Card hover | Scale(1.01) + shadow | 200ms | ease-default |
| Modal open | Fade + scale(0.95→1) | 300ms | ease-out |
| Sidebar toggle | Width transition | 300ms | ease-default |
| Severity badge | Pulse glow (critical only) | 2000ms | infinite |
| Chart load | Draw-in from left | 500ms | ease-out |
| Toast notification | Slide in from right | 300ms | ease-bounce |
| Finding row hover | Background color shift | 100ms | ease-default |

### Accessibility: Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 10. Responsive Breakpoints

### Layout Adaptations

| Breakpoint | Sidebar | Content | Cards | Table |
|-----------|---------|---------|-------|-------|
| `≥ 1536px` (2xl) | Full (260px) | 4-column grid | 4 per row | Full columns |
| `≥ 1280px` (xl) | Full (260px) | 3-column grid | 3 per row | Full columns |
| `≥ 1024px` (lg) | Collapsed (64px) | 2-column grid | 2 per row | Scrollable |
| `≥ 768px` (md) | Hidden (drawer) | 1-column grid | 1 per row | Card view |
| `< 768px` (sm) | Hidden (drawer) | 1-column grid | 1 per row | Card view |

### Mobile Navigation
- Bottom tab bar for primary navigation
- Hamburger menu for full sidebar access
- Swipe gestures for finding navigation
- Pull-to-refresh for audit data

---

## 11. Dark Mode (Default)

SystemAudit defaults to **dark mode** for reduced eye strain during extended audit review sessions.

```css
:root {
  color-scheme: dark light;
}

/* Dark mode is default */
[data-theme="dark"] {
  --sa-bg: #0B1120;
  --sa-bg-elevated: #111827;
  --sa-text: #F1F5F9;
  /* ... full dark palette */
}

[data-theme="light"] {
  --sa-bg: #FFFFFF;
  --sa-bg-elevated: #F8FAFC;
  --sa-text: #0F172A;
  /* ... full light palette */
}
```

---

*This design system is the visual foundation for SystemAudit. All UI implementations must reference these tokens and components for consistency.*
