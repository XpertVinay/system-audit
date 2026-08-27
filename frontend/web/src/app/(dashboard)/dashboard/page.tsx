/**
 * @file app/(dashboard)/dashboard/page.tsx
 * @description Main Cybernetic Vanguard Security Audit Dashboard matching Stitch design.
 */

'use client';

import React from 'react';
import { useAuth } from '@/lib/auth/use-auth';
import {
  ShieldCheck,
  AlertTriangle,
  Zap,
  TrendingDown,
  Clock,
  Server,
  Smartphone,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { CombinedLossGraph } from '@/components/dashboard/combined-loss-graph';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Top Banner Header */}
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
            Security Command Center
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
            Real-time security posture, combined financial loss impact, and automated audit telemetry.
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
              cursor: 'pointer',
            }}
          >
            Export Telemetry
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
            <Zap size={15} /> Run Full Suite Audit
          </button>
        </div>
      </div>

      {/* Core Telemetry Cards Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
        }}
      >
        {/* 1. Overall Security Score Gauge (86/100) */}
        <div
          className="glass-panel"
          style={{
            padding: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--color-text-muted)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Overall Security Score
            </div>
            <div
              style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: '#06b6d4',
                marginTop: '4px',
                lineHeight: 1,
              }}
            >
              86 <span style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)' }}>/100</span>
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '12px',
                fontSize: '0.75rem',
                color: '#22c55e',
                fontWeight: 600,
              }}
            >
              <TrendingDown size={14} /> +4 pts improvement (Across 156 targets)
            </div>
          </div>

          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background:
                'conic-gradient(#06b6d4 0% 86%, rgba(6, 182, 212, 0.15) 86% 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'var(--color-surface-2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={28} color="#06b6d4" />
            </div>
          </div>
        </div>

        {/* 2. Aggregate Risk Card */}
        <div
          className="glass-panel"
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--color-text-muted)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Risk & Active Findings
            </div>
            <span className="severity-chip severity-critical pulse-critical">
              2 Critical
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '12px' }}>
            <span style={{ fontSize: '2.25rem', fontWeight: 900, color: '#f8fafc' }}>
              14
            </span>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
              Aggregate Risk Index
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              marginTop: '14px',
              paddingTop: '12px',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <div style={{ fontSize: '0.75rem', color: 'var(--color-critical)' }}>
              <strong>2</strong> Critical
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-high)' }}>
              <strong>8</strong> High
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-medium)' }}>
              <strong>14</strong> Medium
            </div>
          </div>
        </div>

        {/* 3. OWASP Compliance Status */}
        <div
          className="glass-panel"
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'var(--color-text-muted)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              OWASP Web 2025 & Mobile 2024
            </div>
            <span className="severity-chip severity-pass">18 / 18 Passed</span>
          </div>

          <div style={{ marginTop: '12px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8125rem',
                color: 'var(--color-text-muted)',
                marginBottom: '6px',
              }}
            >
              <span>Compliance Matrix Pass Rate</span>
              <span style={{ color: '#22c55e', fontWeight: 700 }}>100%</span>
            </div>
            <div
              style={{
                height: '8px',
                borderRadius: '9999px',
                background: 'var(--color-surface-3)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, #06b6d4, #22c55e)',
                  borderRadius: '9999px',
                  boxShadow: '0 0 10px rgba(34, 197, 94, 0.5)',
                }}
              />
            </div>
          </div>

          <div
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              marginTop: '12px',
            }}
          >
            Verified via non-invasive DAST & SAST scans
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <CombinedLossGraph />

        <div className="glass-panel" style={{ padding: '24px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
            }}
          >
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc' }}>
              Recent Activity
            </h3>
            <Clock size={16} color="var(--color-text-muted)" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                display: 'flex',
                gap: '12px',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-surface-3)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(6, 182, 212, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <CheckCircle2 size={18} color="#06b6d4" />
              </div>
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#f8fafc' }}>
                  Perimeter Scan Complete
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  2 mins ago • 0 new vulnerabilities
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '12px',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-surface-3)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <AlertTriangle size={18} color="#ef4444" />
              </div>
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#f8fafc' }}>
                  IAM Anomaly Detected
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  15 mins ago • Multiple failed logins
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '12px',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-surface-3)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(139, 92, 246, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Lock size={18} color="#8b5cf6" />
              </div>
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#f8fafc' }}>
                  BOLA Endpoint Audit
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  1 hour ago • Target api.acme-corp.com
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Verified Targets Grid */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f8fafc' }}>
              Active Verified Audit Targets
            </h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
              LAW I Domain Verified Targets (DNS TXT & Auth Token)
            </p>
          </div>
          <button
            style={{
              background: 'transparent',
              border: '1px solid var(--color-border)',
              color: 'var(--color-primary)',
              borderRadius: 'var(--radius-md)',
              padding: '6px 14px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Manage Targets
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px',
          }}
        >
          <div
            style={{
              background: 'var(--color-surface-3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Server size={22} color="#06b6d4" />
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f8fafc' }}>
                  api.acme-corp.com
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  Web DAST • Verified via DNS TXT
                </div>
              </div>
            </div>
            <span className="severity-chip severity-pass">Active</span>
          </div>

          <div
            style={{
              background: 'var(--color-surface-3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Smartphone size={22} color="#8b5cf6" />
              <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f8fafc' }}>
                  Acme Mobile App v2.4 (.apk)
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  Mobile Binary • Verified Hash
                </div>
              </div>
            </div>
            <span className="severity-chip severity-pass">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
