/**
 * @file components/landing/compliance-section.tsx
 * @description Framework matrix connected into central Compliance Coverage Engine with active beam connections & readiness positioning.
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPLIANCE_FRAMEWORKS, ComplianceFramework } from '@/constants/landing-data';
import { FileCheck, Shield, CheckCircle2, Info, ArrowUpRight, Zap } from 'lucide-react';

export function ComplianceSection() {
  const [selectedFramework, setSelectedFramework] = useState<ComplianceFramework>(COMPLIANCE_FRAMEWORKS[0]);

  return (
    <section
      id="compliance"
      style={{
        padding: '120px 0',
        background: '#030406',
        position: 'relative',
      }}
      className="bg-cyber-grid"
    >
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#06b6d4',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            [ CONTINUOUS COMPLIANCE MAPPING ]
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
            AUTOMATED COMPLIANCE COVERAGE ENGINE
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            Bridge technical infrastructure telemetry directly to international regulatory frameworks. Collect auditor-ready evidence automatically across your entire stack.
          </p>
        </div>

        {/* Framework Matrix & Engine Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '32px',
            alignItems: 'start',
          }}
          className="lg:grid-cols-12"
        >
          {/* Left Column: 7 Framework Cards Grid (7 cols) */}
          <div className="lg:col-span-7" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {COMPLIANCE_FRAMEWORKS.map((fw) => {
              const isSelected = selectedFramework.id === fw.id;

              return (
                <motion.div
                  key={fw.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedFramework(fw)}
                  style={{
                    padding: '20px',
                    borderRadius: '14px',
                    background: isSelected ? 'rgba(6, 182, 212, 0.12)' : 'rgba(10, 13, 20, 0.8)',
                    border: isSelected ? '1px solid #06b6d4' : '1px solid rgba(255, 255, 255, 0.08)',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 0 25px rgba(6, 182, 212, 0.25)' : 'none',
                    transition: 'all 200ms ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff' }}>{fw.name}</span>
                    <span
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: isSelected ? '#00ff66' : '#06b6d4',
                      }}
                    >
                      {fw.coveragePercent}% READINESS
                    </span>
                  </div>

                  <p style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4, marginBottom: '14px' }}>
                    {fw.fullName}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.6875rem', color: '#64748b' }}>{fw.controlsCount} Mapped Controls</span>
                    <span style={{ fontSize: '0.75rem', color: isSelected ? '#00ff66' : '#38bdf8', fontWeight: 600 }}>
                      Inspect Engine →
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Central Compliance Engine Inspector Panel (5 cols) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFramework.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                style={{
                  borderRadius: '20px',
                  background: 'rgba(10, 13, 20, 0.95)',
                  border: '1px solid rgba(6, 182, 212, 0.4)',
                  padding: '32px',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 35px rgba(6, 182, 212, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'rgba(6, 182, 212, 0.15)',
                      border: '1px solid #06b6d4',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FileCheck size={22} color="#06b6d4" />
                  </div>
                  <div>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', color: '#06b6d4', fontWeight: 700 }}>
                      FRAMEWORK ENGINE INSPECTOR
                    </span>
                    <h3 style={{ fontSize: '1.375rem', fontWeight: 800, color: '#ffffff' }}>
                      {selectedFramework.name}
                    </h3>
                  </div>
                </div>

                <p style={{ fontSize: '0.938rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '24px' }}>
                  {selectedFramework.description}
                </p>

                {/* Progress Bar */}
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '8px' }}>
                    <span style={{ color: '#ffffff', fontWeight: 600 }}>Automated Control Readiness</span>
                    <span style={{ color: '#00ff66', fontWeight: 800 }}>{selectedFramework.coveragePercent}%</span>
                  </div>
                  <div style={{ height: '8px', borderRadius: '9999px', background: 'rgba(255, 255, 255, 0.08)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${selectedFramework.coveragePercent}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #06b6d4, #00ff66)',
                        borderRadius: '9999px',
                        boxShadow: '0 0 10px rgba(0, 255, 102, 0.5)',
                      }}
                    />
                  </div>
                </div>

                {/* Key Controls Mapped */}
                <h4 style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                  Key Telemetry Control Mappings
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                  {selectedFramework.keyControls.map((ctrl) => (
                    <div
                      key={ctrl}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                      }}
                    >
                      <span style={{ fontSize: '0.8125rem', color: '#cbd5e1', fontWeight: 500 }}>{ctrl}</span>
                      <CheckCircle2 size={16} color="#00ff66" />
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: '14px',
                    borderRadius: '10px',
                    background: 'rgba(56, 189, 248, 0.06)',
                    border: '1px solid rgba(56, 189, 248, 0.15)',
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'flex-start',
                  }}
                >
                  <Info size={16} color="#38bdf8" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <p style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4 }}>
                    <strong>Readiness Notice:</strong> SystemAudit provides automated readiness assessments, gap remediation, and auditor evidence collection. Official certification audits are performed by licensed 3rd-party CPA/ISO audit partners.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
