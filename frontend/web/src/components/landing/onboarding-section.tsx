/**
 * @file components/landing/onboarding-section.tsx
 * @description Interactive Before vs After Architecture Transformation visualizer scrubbing between chaotic inherited state and clean audited state.
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, AlertTriangle, ArrowRight, CheckCircle2, Sliders, Server, Code, FileText, Users, Lock, Sparkles } from 'lucide-react';

export function OnboardingSection() {
  const [viewState, setViewState] = useState<'before' | 'after'>('after');
  const [sliderVal, setSliderVal] = useState<number>(100); // 0 = Before (Inherited Chaos), 100 = After (Secured State)

  const isSecured = sliderVal > 50;

  return (
    <section
      id="onboarding"
      style={{
        padding: '120px 0',
        background: '#030406',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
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
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: '#8b5cf6',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            [ RAPID TECHNICAL DUE DILIGENCE ]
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
            DON'T INHERIT THE UNKNOWN.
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
            Taking over a legacy project, cloud environment, or vendor codebase? Our 7-day technical onboarding audit replaces technical debt anxiety with total architectural transparency.
          </p>
        </div>

        {/* Interactive Scrubbing Transformation Visualizer Card */}
        <div
          style={{
            borderRadius: '24px',
            background: 'rgba(10, 13, 20, 0.95)',
            border: isSecured ? '1px solid rgba(0, 255, 102, 0.4)' : '1px solid rgba(239, 68, 68, 0.4)',
            padding: '40px',
            boxShadow: isSecured ? '0 25px 70px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 255, 102, 0.15)' : '0 25px 70px rgba(0, 0, 0, 0.8), 0 0 40px rgba(239, 68, 68, 0.15)',
            transition: 'all 500ms ease',
          }}
        >
          {/* Top Interactive Slider Scrub Controller */}
          <div
            style={{
              marginBottom: '40px',
              background: 'rgba(255, 255, 255, 0.03)',
              padding: '24px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sliders size={18} color="#00ff66" />
                <span style={{ fontSize: '0.875rem', fontWeight: 800, color: '#ffffff' }}>
                  SCRUB ARCHITECTURE TRANSFORMATION
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: isSecured ? '#00ff66' : '#ef4444',
                }}
              >
                {isSecured ? '[ STATE: AUDITED & ONBOARDED ]' : '[ STATE: INHERITED CHAOS ]'}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              style={{
                width: '100%',
                height: '8px',
                borderRadius: '9999px',
                accentColor: isSecured ? '#00ff66' : '#ef4444',
                cursor: 'pointer',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b' }}>
              <span>← BEFORE: Undocumented Legacy Code & Hidden Vulnerabilities</span>
              <span>AFTER: Fully Documented, Secured & Ready →</span>
            </div>
          </div>

          {/* Transformation Pipeline Nodes */}
          <div style={{ marginBottom: '40px' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px' }}>
              {isSecured ? 'AUDITED ONBOARDED STATE' : 'INHERITED UNKNOWN STATE'}
            </h3>

            {/* Before vs After Pipeline Nodes Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
              {!isSecured ? (
                <>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444' }}>
                    <Code size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>UNRESOLVED CODE</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Legacy Tech Debt</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444' }}>
                    <Server size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>CLOUD DRIFT</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Manual Configs</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444' }}>
                    <Lock size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>HIDDEN RISKS</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Hardcoded Keys</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444' }}>
                    <FileText size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>NO DOCS</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Zero Diagrams</div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0, 255, 102, 0.1)', border: '1px solid rgba(0, 255, 102, 0.3)', color: '#00ff66' }}>
                    <CheckCircle2 size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>UNDERSTOOD</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Full Code Mapping</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0, 255, 102, 0.1)', border: '1px solid rgba(0, 255, 102, 0.3)', color: '#00ff66' }}>
                    <FileText size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>DOCUMENTED</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Architecture Specs</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0, 255, 102, 0.1)', border: '1px solid rgba(0, 255, 102, 0.3)', color: '#00ff66' }}>
                    <ShieldCheck size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>SECURED</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Patched IAM & Secrets</div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0, 255, 102, 0.1)', border: '1px solid rgba(0, 255, 102, 0.3)', color: '#00ff66' }}>
                    <Sparkles size={20} style={{ marginBottom: '8px' }} />
                    <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>READY TO SHIP</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Handover Playbook</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
