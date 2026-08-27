/**
 * @file components/landing/findings-section.tsx
 * @description Interactive Findings Explorer displaying realistic vulnerabilities with severity filtering, evidence traces, and verified status.
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SECURITY_FINDINGS, SecurityFinding } from '@/constants/landing-data';
import { ShieldAlert, ChevronDown, CheckCircle2, AlertOctagon, Terminal, Code, Wrench } from 'lucide-react';

export function FindingsSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Critical' | 'High' | 'Medium' | 'Low'>('All');
  const [expandedFindingId, setExpandedFindingId] = useState<string>('finding-1');

  const filteredFindings = SECURITY_FINDINGS.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.severity === activeFilter;
  });

  const getSeverityBadgeClass = (severity: SecurityFinding['severity']) => {
    switch (severity) {
      case 'Critical':
        return 'severity-chip severity-critical pulse-critical';
      case 'High':
        return 'severity-chip severity-high';
      case 'Medium':
        return 'severity-chip severity-medium';
      case 'Low':
        return 'severity-chip severity-low';
      default:
        return 'severity-chip severity-low';
    }
  };

  return (
    <section
      id="findings"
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
        {/* Section Header */}
        <div style={{ marginBottom: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#ef4444',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              [ VULNERABILITY & DRIFT TELEMETRY ]
            </div>
            <h2
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: '#ffffff',
                lineHeight: 1.1,
              }}
            >
              FINDINGS EXPLORER
            </h2>
          </div>

          {/* Severity Filter Tabs */}
          <div style={{ display: 'flex', gap: '8px', background: 'rgba(255, 255, 255, 0.04)', padding: '6px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            {(['All', 'Critical', 'High', 'Medium', 'Low'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  background: activeFilter === filter ? '#00ff66' : 'transparent',
                  color: activeFilter === filter ? '#000000' : '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.8125rem',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Findings List Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredFindings.map((finding) => {
            const isExpanded = expandedFindingId === finding.id;

            return (
              <div
                key={finding.id}
                style={{
                  borderRadius: '16px',
                  background: 'rgba(10, 13, 20, 0.85)',
                  border: isExpanded ? '1px solid rgba(0, 255, 102, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                  overflow: 'hidden',
                  transition: 'border-color 300ms ease',
                }}
              >
                {/* Accordion Header Bar */}
                <div
                  onClick={() => setExpandedFindingId(isExpanded ? '' : finding.id)}
                  style={{
                    padding: '24px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '280px' }}>
                    <span className={getSeverityBadgeClass(finding.severity)}>{finding.severity}</span>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
                        [{finding.category}]
                      </span>
                      <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>
                        {finding.title}
                      </h3>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(0, 255, 102, 0.08)', padding: '6px 12px', borderRadius: '9999px', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
                      <CheckCircle2 size={14} color="#00ff66" />
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#00ff66' }}>{finding.status}</span>
                    </div>

                    <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={20} color="#94a3b8" />
                    </motion.div>
                  </div>
                </div>

                {/* Expanded Details Body */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        padding: '0 28px 28px 28px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                        background: 'rgba(5, 6, 8, 0.6)',
                      }}
                    >
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', paddingTop: '24px' }} className="lg:grid-cols-12">
                        {/* Business Impact (6 cols) */}
                        <div className="lg:col-span-6" style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontWeight: 700, fontSize: '0.8125rem', marginBottom: '10px' }}>
                            <AlertOctagon size={16} /> BUSINESS & SECURITY IMPACT
                          </div>
                          <p style={{ fontSize: '0.875rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                            {finding.impact}
                          </p>
                        </div>

                        {/* Technical Evidence (6 cols) */}
                        <div className="lg:col-span-6" style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontWeight: 700, fontSize: '0.8125rem', marginBottom: '10px' }}>
                            <Terminal size={16} /> TECHNICAL EVIDENCE & TELEMETRY
                          </div>
                          <pre
                            style={{
                              fontFamily: 'JetBrains Mono, monospace',
                              fontSize: '0.75rem',
                              color: '#38bdf8',
                              background: '#030406',
                              padding: '12px',
                              borderRadius: '8px',
                              whiteSpace: 'pre-wrap',
                              overflowX: 'auto',
                            }}
                          >
                            {finding.evidence}
                          </pre>
                        </div>

                        {/* Recommended Remediation (12 cols) */}
                        <div className="lg:col-span-12" style={{ background: 'rgba(0, 255, 102, 0.05)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00ff66', fontWeight: 700, fontSize: '0.8125rem', marginBottom: '10px' }}>
                            <Wrench size={16} /> RECOMMENDED ENGINEERING REMEDIATION FIX
                          </div>
                          <p style={{ fontSize: '0.875rem', color: '#ffffff', lineHeight: 1.6 }}>
                            {finding.remediation}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
