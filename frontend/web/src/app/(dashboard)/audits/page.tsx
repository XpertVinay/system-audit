/**
 * @file app/(dashboard)/audits/page.tsx
 * @description Audit List & Audit Results view matching Stitch design Audit List - Desktop screen.
 */

'use client';

import React, { useState } from 'react';
import {
  FileCheck,
  Search,
  Filter,
  Download,
  Zap,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight,
  TrendingUp,
  Server,
  Smartphone,
} from 'lucide-react';

const AUDIT_LIST_DATA = [
  {
    id: 'AUD-9901',
    target: 'api.acme-corp.com/v1',
    type: 'Web DAST & OWASP Top 10',
    icon: Server,
    status: 'Completed',
    score: 92,
    critical: 1,
    high: 3,
    executed: '2 hours ago',
  },
  {
    id: 'AUD-9902',
    target: 'Acme Android App (.apk)',
    type: 'Mobile Binary Grey-box',
    icon: Smartphone,
    status: 'Completed',
    score: 88,
    critical: 0,
    high: 2,
    executed: '5 hours ago',
  },
  {
    id: 'AUD-9903',
    target: 'auth.acme-corp.com',
    type: 'BOLA & OAuth Pentest',
    icon: Server,
    status: 'Completed',
    score: 78,
    critical: 2,
    high: 5,
    executed: '1 day ago',
  },
  {
    id: 'AUD-9904',
    target: 'checkout.acme-corp.com',
    type: 'Load & Stress Simulation',
    icon: Server,
    status: 'In Progress',
    score: 95,
    critical: 0,
    high: 0,
    executed: 'Running now',
  },
];

export default function AuditsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAudit, setSelectedAudit] = useState(AUDIT_LIST_DATA[0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header & Controls */}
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
            Security Audits
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
            Manage and monitor all automated and manual non-invasive security scan runs.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            style={{
              background: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)',
              borderRadius: 'var(--radius-md)',
              padding: '8px 16px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <Filter size={15} /> Filter
          </button>
          <button
            style={{
              background: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)',
              borderRadius: 'var(--radius-md)',
              padding: '8px 16px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <Download size={15} /> Export PDF
          </button>
          <button
            style={{
              background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
              color: '#ffffff',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              padding: '8px 18px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)',
            }}
          >
            <Zap size={15} /> Run New Scan
          </button>
        </div>
      </div>

      {/* Audit Summary Metrics Cards (From Stitch Design) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        }}
      >
        {/* Card 1: Total Audits (30d) */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
            TOTAL AUDITS (30D)
          </div>
          <div
            style={{
              fontSize: '2.25rem',
              fontWeight: 900,
              color: '#f8fafc',
              marginTop: '4px',
              lineHeight: 1,
            }}
          >
            1,248
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              color: '#22c55e',
              marginTop: '10px',
              fontWeight: 600,
            }}
          >
            <TrendingUp size={14} /> +12% vs last month
          </div>
        </div>

        {/* Card 2: Critical Findings */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
            CRITICAL FINDINGS
          </div>
          <div
            style={{
              fontSize: '2.25rem',
              fontWeight: 900,
              color: '#ef4444',
              marginTop: '4px',
              lineHeight: 1,
            }}
          >
            42
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '10px' }}>
            Requires immediate remediation
          </div>
        </div>

        {/* Card 3: Average Security Score */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
            AVERAGE SECURITY SCORE
          </div>
          <div
            style={{
              fontSize: '2.25rem',
              fontWeight: 900,
              color: '#06b6d4',
              marginTop: '4px',
              lineHeight: 1,
            }}
          >
            86 <span style={{ fontSize: '1.125rem', color: 'var(--color-text-muted)' }}>/100</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '10px' }}>
            Across 156 active targets
          </div>
        </div>
      </div>

      {/* Audit Detail Inspector Section (Stitch 92/100 Circular Posture Gauge) */}
      {selectedAudit && (
        <div
          className="glass-panel glow-border-cyan"
          style={{ padding: '28px', display: 'flex', gap: '32px', alignItems: 'center' }}
        >
          {/* Left: 92/100 Posture Score Gauge */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background:
                  'conic-gradient(#06b6d4 0% 92%, rgba(6, 182, 212, 0.15) 92% 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 30px rgba(6, 182, 212, 0.4)',
              }}
            >
              <div
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  background: 'var(--color-surface-2)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: '2rem', fontWeight: 900, color: '#06b6d4', lineHeight: 1 }}>
                  {selectedAudit.score}
                </span>
                <span style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
                  POSTURE
                </span>
              </div>
            </div>
          </div>

          {/* Right: Selected Audit Info */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <span className="severity-chip severity-pass">{selectedAudit.status}</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                Audit ID: {selectedAudit.id}
              </span>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc' }}>
              {selectedAudit.target}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Type: {selectedAudit.type} • Executed {selectedAudit.executed}
            </p>

            <div style={{ display: 'flex', gap: '20px', marginTop: '16px' }}>
              <div style={{ fontSize: '0.8125rem' }}>
                <span style={{ color: '#ef4444', fontWeight: 700 }}>
                  {selectedAudit.critical}
                </span>{' '}
                Critical Findings
              </div>
              <div style={{ fontSize: '0.8125rem' }}>
                <span style={{ color: '#f97316', fontWeight: 700 }}>
                  {selectedAudit.high}
                </span>{' '}
                High Findings
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filterable Datatable */}
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr
              style={{
                borderBottom: '1px solid var(--color-border)',
                background: 'rgba(15, 23, 42, 0.6)',
              }}
            >
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                AUDIT ID & TARGET
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                SCAN TYPE
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                STATUS
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                SECURITY SCORE
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                EXECUTED
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                ACTION
              </th>
            </tr>
          </thead>
          <tbody>
            {AUDIT_LIST_DATA.map((audit) => {
              const TargetIcon = audit.icon;
              const isSelected = selectedAudit.id === audit.id;

              return (
                <tr
                  key={audit.id}
                  onClick={() => setSelectedAudit(audit)}
                  style={{
                    borderBottom: '1px solid var(--color-border)',
                    background: isSelected ? 'rgba(6, 182, 212, 0.08)' : 'transparent',
                    cursor: 'pointer',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <TargetIcon size={18} color="var(--color-primary)" />
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f8fafc' }}>
                          {audit.target}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                          {audit.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '0.8125rem', color: '#f8fafc' }}>
                    {audit.type}
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span
                      className={`severity-chip ${
                        audit.status === 'Completed' ? 'severity-pass' : 'severity-low'
                      }`}
                    >
                      {audit.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 800, color: '#06b6d4' }}>
                      {audit.score} /100
                    </span>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                    {audit.executed}
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <button
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-primary)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '4px 10px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Inspect Report
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
