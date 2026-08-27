/**
 * @file components/landing/dashboard-section.tsx
 * @description Simulated live security audit command center interface with animated risk gauge, telemetry cards, and streaming CLI log output.
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, Terminal, Cpu, CheckCircle2, Activity, Play, RefreshCw, Zap, Lock, Server } from 'lucide-react';

export function DashboardSection() {
  const [activeTab, setActiveTab] = useState<'overview' | 'terminal' | 'telemetry'>('overview');
  const [logLines, setLogLines] = useState<string[]>([
    '> INITIALIZING AUDIT ENGINE v4.2...',
    '> DISCOVERING ASSETS ......... 184 TARGETS FOUND',
    '> MAPPING CLOUD SERVICES ..... 67 ACTIVE NODES',
    '> ANALYZING IAM PRIVILEGES ... BOLA RISK DETECTED',
    '> SCANNING CI/CD PIPELINES ... SECRETS EXPOSURE IN ACTIONS',
  ]);

  // Live streaming log simulation
  useEffect(() => {
    const rawLogs = [
      '> VALIDATING CONTROLS ......... 92% VERIFIED',
      '> VERIFYING AES-256 GCM ...... ENCRYPTION OK',
      '> RE-TESTING BOLA ENDPOINTS ... REMEDIATION VERIFIED',
      '> COMPLIANCE ENGINE SCORE ..... 98/100 SOC 2 READY',
      '> AUDIT STATUS ................ COMPLIANT / READY TO SHIP',
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < rawLogs.length) {
        setLogLines((prev) => [...prev, rawLogs[index]]);
        index++;
      } else {
        index = 0;
        setLogLines([
          '> INITIALIZING AUDIT ENGINE v4.2...',
          '> DISCOVERING ASSETS ......... 184 TARGETS FOUND',
          '> MAPPING CLOUD SERVICES ..... 67 ACTIVE NODES',
        ]);
      }
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="dashboard"
      style={{
        padding: '120px 0',
        background: '#050608',
        position: 'relative',
      }}
    >
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: '56px', maxWidth: '760px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#00ff66',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            [ AUDIT COMMAND CENTER TELEMETRY ]
          </div>
          <h2
            style={{
              fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              lineHeight: 1.1,
              marginBottom: '16px',
            }}
          >
            SEE WHAT WE SEE
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              lineHeight: 1.6,
            }}
          >
            Real-time security scorecards, continuous control verification, and live vulnerability telemetry presented in a unified command center.
          </p>
        </div>

        {/* Command Center Dashboard Window Shell */}
        <div
          style={{
            borderRadius: '20px',
            background: 'rgba(10, 13, 20, 0.95)',
            border: '1px solid rgba(0, 255, 102, 0.3)',
            boxShadow: '0 25px 70px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 255, 102, 0.15)',
            overflow: 'hidden',
          }}
        >
          {/* Top Bar Window Navigation Controls */}
          <div
            style={{
              padding: '16px 24px',
              background: '#030406',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00ff66' }} />
              </div>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 600 }}>
                systemaudit // live-telemetry-panel
              </span>
            </div>

            {/* Tab Switches */}
            <div style={{ display: 'flex', gap: '8px', background: 'rgba(255, 255, 255, 0.05)', padding: '4px', borderRadius: '8px' }}>
              <button
                onClick={() => setActiveTab('overview')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  background: activeTab === 'overview' ? '#00ff66' : 'transparent',
                  color: activeTab === 'overview' ? '#000000' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('terminal')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  background: activeTab === 'terminal' ? '#00ff66' : 'transparent',
                  color: activeTab === 'terminal' ? '#000000' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Live CLI Stream
              </button>
              <button
                onClick={() => setActiveTab('telemetry')}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  background: activeTab === 'telemetry' ? '#00ff66' : 'transparent',
                  color: activeTab === 'telemetry' ? '#000000' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Infra Health
              </button>
            </div>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div style={{ padding: '32px', display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }} className="lg:grid-cols-12">
              {/* Score Gauge (4 cols) */}
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  borderRadius: '16px',
                  padding: '24px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                }}
                className="lg:col-span-4"
              >
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, marginBottom: '16px' }}>
                  OVERALL AUDIT SCORE
                </div>
                <div
                  style={{
                    position: 'relative',
                    width: '140px',
                    height: '140px',
                    borderRadius: '50%',
                    background: 'conic-gradient(#00ff66 0% 92%, rgba(0, 255, 102, 0.15) 92% 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 30px rgba(0, 255, 102, 0.3)',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      width: '110px',
                      height: '110px',
                      borderRadius: '50%',
                      background: '#050608',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontSize: '2.5rem', fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>92</span>
                    <span style={{ fontSize: '0.75rem', color: '#00ff66', fontWeight: 700 }}>COMPLIANT</span>
                  </div>
                </div>
                <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                  184 Assets Assessed • 92% Controls Verified
                </span>
              </div>

              {/* Telemetry Metrics Grid (8 cols) */}
              <div className="lg:col-span-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {/* Metric 1 */}
                <div style={{ background: 'rgba(15, 23, 42, 0.5)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>CRITICAL FINDINGS</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: '#ef4444', marginTop: '6px' }}>00</div>
                  <div style={{ fontSize: '0.75rem', color: '#00ff66', marginTop: '4px' }}>✓ 3 Resolved & Verified</div>
                </div>

                {/* Metric 2 */}
                <div style={{ background: 'rgba(15, 23, 42, 0.5)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>COMPLIANCE COVERAGE</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: '#00ff66', marginTop: '6px' }}>98%</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>SOC 2 & ISO 27001</div>
                </div>

                {/* Metric 3 */}
                <div style={{ background: 'rgba(15, 23, 42, 0.5)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>INFRASTRUCTURE HEALTH</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: '#38bdf8', marginTop: '6px' }}>99.9%</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>0 IaC Drifts</div>
                </div>

                {/* Metric 4 */}
                <div style={{ background: 'rgba(15, 23, 42, 0.5)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>DEVOPS MATURITY</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: '#8b5cf6', marginTop: '6px' }}>LEVEL 4</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>Automated CI/CD</div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Terminal Stream */}
          {activeTab === 'terminal' && (
            <div style={{ padding: '24px' }}>
              <div className="terminal-container" style={{ minHeight: '260px' }}>
                {logLines.map((line, idx) => (
                  <div key={idx} style={{ marginBottom: '6px' }}>
                    {line}
                  </div>
                ))}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '12px', color: '#00ff66' }}>
                  <span style={{ width: '8px', height: '14px', background: '#00ff66', display: 'inline-block' }} className="pulse-lime" />
                  <span>AWAITING NEXT SCAN CYCLE...</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Infrastructure Health */}
          {activeTab === 'telemetry' && (
            <div style={{ padding: '32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              <div style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ffffff' }}>API Gateway & Auth Endpoints</span>
                  <span style={{ fontSize: '0.75rem', color: '#00ff66', fontWeight: 700 }}>PASSED</span>
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>BOLA/IDOR scans passed on 42 public REST routes.</div>
              </div>

              <div style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ffffff' }}>PostgreSQL & Redis Clusters</span>
                  <span style={{ fontSize: '0.75rem', color: '#00ff66', fontWeight: 700 }}>PASSED</span>
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>AES-256 encryption at rest verified. TLS 1.3 in transit.</div>
              </div>

              <div style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ffffff' }}>GitHub Actions CI/CD Pipeline</span>
                  <span style={{ fontSize: '0.75rem', color: '#00ff66', fontWeight: 700 }}>PASSED</span>
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Zero secret leakage in runner logs; SAST scanner clean.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
