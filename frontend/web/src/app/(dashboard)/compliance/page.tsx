/**
 * @file app/(dashboard)/compliance/page.tsx
 * @description OWASP Top 10 (2025 Web & 2024 Mobile) Compliance Scorecard Page.
 */

'use client';

import React from 'react';
import { Scale, CheckCircle2, XCircle, AlertTriangle, ShieldCheck, Download } from 'lucide-react';

const OWASP_ITEMS = [
  { code: 'A01:2025', title: 'Broken Access Control', status: 'PASS', score: '10/10', tests: '24 Scans' },
  { code: 'A02:2025', title: 'Cryptographic Failures', status: 'PASS', score: '9/10', tests: '18 Scans' },
  { code: 'A03:2025', title: 'Supply Chain & Dependency Risk', status: 'FAIL', score: '4/10', tests: '12 Scans' },
  { code: 'A04:2025', title: 'Insecure Design', status: 'PASS', score: '10/10', tests: '15 Scans' },
  { code: 'A05:2025', title: 'Injection (SQL, NoSQL, OS)', status: 'PASS', score: '10/10', tests: '32 Scans' },
  { code: 'A06:2025', title: 'Security Misconfiguration', status: 'WARN', score: '7/10', tests: '20 Scans' },
  { code: 'A07:2025', title: 'Identification & Auth Failures', status: 'PASS', score: '9/10', tests: '28 Scans' },
  { code: 'A08:2025', title: 'Software & Data Integrity Failures', status: 'PASS', score: '10/10', tests: '14 Scans' },
  { code: 'A09:2025', title: 'Security Logging & Monitoring', status: 'FAIL', score: '5/10', tests: '10 Scans' },
  { code: 'A10:2025', title: 'Server-Side Request Forgery (SSRF)', status: 'PASS', score: '10/10', tests: '16 Scans' },
];

export default function CompliancePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1
            style={{
              fontSize: '1.875rem',
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: '-0.02em',
            }}
          >
            OWASP Compliance Scorecard
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
            Automated verification against OWASP Web Top 10 (2025) and OWASP Mobile Top 10 (2024).
          </p>
        </div>
        <button
          style={{
            background: 'var(--color-surface-2)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 20px',
            fontSize: '0.8125rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
          }}
        >
          <Download size={16} /> Export Compliance Report PDF
        </button>
      </div>

      {/* Compliance Overview Card */}
      <div
        className="glass-panel glow-border-cyan"
        style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
            Overall OWASP Web Top 10 Status
          </span>
          <div style={{ fontSize: '2.25rem', fontWeight: 900, color: '#06b6d4', marginTop: '4px' }}>
            8 / 10 Categories Passed
          </div>
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            2 Failures detected: Supply Chain Risk & Logging/Monitoring.
          </p>
        </div>
        <div className="severity-chip severity-pass" style={{ fontSize: '1rem', padding: '10px 20px' }}>
          <ShieldCheck size={20} /> 80% Compliant
        </div>
      </div>

      {/* OWASP Matrix Table */}
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(15, 23, 42, 0.6)' }}>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                OWASP CODE
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                CATEGORY NAME
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                STATUS
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                SCORE
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                EXECUTED SCANS
              </th>
            </tr>
          </thead>
          <tbody>
            {OWASP_ITEMS.map((item) => (
              <tr key={item.code} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '16px 20px', fontFamily: 'monospace', color: '#06b6d4', fontWeight: 700 }}>
                  {item.code}
                </td>
                <td style={{ padding: '16px 20px', fontSize: '0.875rem', fontWeight: 600, color: '#f8fafc' }}>
                  {item.title}
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <span
                    className={`severity-chip ${
                      item.status === 'PASS'
                        ? 'severity-pass'
                        : item.status === 'FAIL'
                        ? 'severity-critical'
                        : 'severity-medium'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td style={{ padding: '16px 20px', fontSize: '0.875rem', fontWeight: 800, color: '#f8fafc' }}>
                  {item.score}
                </td>
                <td style={{ padding: '16px 20px', fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                  {item.tests}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
