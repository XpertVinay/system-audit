/**
 * @file components/landing/audit-journey-section.tsx
 * @description Pinned horizontal storytelling pipeline spanning 7 audit stages (Discover to Handover).
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JOURNEY_STAGES } from '@/constants/landing-data';
import { CheckCircle2, ChevronRight, Search, Map, ShieldAlert, Cpu, Wrench, RotateCcw, Award } from 'lucide-react';

export function AuditJourneySection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStage = JOURNEY_STAGES[activeStepIndex];

  const getStageIcon = (step: number) => {
    switch (step) {
      case 1:
        return <Search size={22} color="#00ff66" />;
      case 2:
        return <Map size={22} color="#06b6d4" />;
      case 3:
        return <ShieldAlert size={22} color="#ef4444" />;
      case 4:
        return <Cpu size={22} color="#f59e0b" />;
      case 5:
        return <Wrench size={22} color="#38bdf8" />;
      case 6:
        return <RotateCcw size={22} color="#8b5cf6" />;
      case 7:
        return <Award size={22} color="#00ff66" />;
      default:
        return <Search size={22} color="#00ff66" />;
    }
  };

  return (
    <section
      id="journey"
      style={{
        padding: '120px 0',
        background: '#030406',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'relative',
        overflow: 'hidden',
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
              color: '#00ff66',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            [ END-TO-END WORKFLOW PIPELINE ]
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
            FROM UNKNOWN → AUDIT-READY
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              maxWidth: '640px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            A 7-stage non-invasive audit workflow designed to give your engineering team complete clarity, zero friction, and continuous compliance proof.
          </p>
        </div>

        {/* Horizontal Pipeline Steps Selector Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '16px',
            marginBottom: '40px',
            scrollbarWidth: 'thin',
          }}
        >
          {JOURNEY_STAGES.map((stage, idx) => {
            const isActive = idx === activeStepIndex;
            const isPassed = idx < activeStepIndex;

            return (
              <React.Fragment key={stage.id}>
                <button
                  onClick={() => setActiveStepIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 18px',
                    borderRadius: '12px',
                    background: isActive ? 'rgba(0, 255, 102, 0.12)' : 'rgba(15, 23, 42, 0.6)',
                    border: isActive ? '1px solid #00ff66' : '1px solid rgba(255, 255, 255, 0.08)',
                    color: isActive ? '#00ff66' : isPassed ? '#ffffff' : '#64748b',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 200ms ease',
                    boxShadow: isActive ? '0 0 15px rgba(0, 255, 102, 0.2)' : 'none',
                  }}
                >
                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: isActive ? '#00ff66' : isPassed ? '#22c55e' : 'rgba(255, 255, 255, 0.1)',
                      color: isActive || isPassed ? '#000000' : '#94a3b8',
                      fontSize: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                    }}
                  >
                    {stage.step}
                  </span>
                  <span>{stage.title}</span>
                </button>

                {idx < JOURNEY_STAGES.length - 1 && (
                  <ChevronRight size={16} color="rgba(255, 255, 255, 0.2)" style={{ flexShrink: 0 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Stage Detailed Display Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              borderRadius: '20px',
              background: 'rgba(10, 13, 20, 0.9)',
              border: '1px solid rgba(0, 255, 102, 0.3)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 255, 102, 0.15)',
              padding: '40px',
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '40px',
            }}
            className="lg:grid-cols-12"
          >
            {/* Stage Technical Illustration & Status */}
            <div className="lg:col-span-5" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    background: 'rgba(0, 255, 102, 0.1)',
                    color: '#00ff66',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    marginBottom: '20px',
                  }}
                >
                  STAGE 0{activeStage.step} // {activeStage.statusLabel}
                </div>

                <h3 style={{ fontSize: '2rem', fontWeight: 900, color: '#ffffff', marginBottom: '16px', letterSpacing: '-0.02em' }}>
                  {activeStage.title}
                </h3>

                {/* SVG Technical Vector Diagram */}
                <div
                  style={{
                    width: '100%',
                    height: '200px',
                    borderRadius: '12px',
                    background: '#050608',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  className="bg-cyber-grid-dense"
                >
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '16px',
                      background: 'rgba(0, 255, 102, 0.1)',
                      border: '1px solid #00ff66',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px',
                      boxShadow: '0 0 20px rgba(0, 255, 102, 0.3)',
                    }}
                  >
                    {getStageIcon(activeStage.step)}
                  </div>
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.75rem',
                      color: '#00ff66',
                      fontWeight: 700,
                    }}
                  >
                    [ AUTOMATED ENGINE EXECUTION ]
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: activeStepIndex === 0 ? '#64748b' : '#ffffff',
                    fontWeight: 600,
                    cursor: activeStepIndex === 0 ? 'not-allowed' : 'pointer',
                  }}
                >
                  ← Previous Stage
                </button>
                <button
                  disabled={activeStepIndex === JOURNEY_STAGES.length - 1}
                  onClick={() => setActiveStepIndex((prev) => Math.min(JOURNEY_STAGES.length - 1, prev + 1))}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: '8px',
                    background: activeStepIndex === JOURNEY_STAGES.length - 1 ? 'rgba(255, 255, 255, 0.05)' : '#00ff66',
                    color: activeStepIndex === JOURNEY_STAGES.length - 1 ? '#64748b' : '#000000',
                    border: 'none',
                    fontWeight: 700,
                    cursor: activeStepIndex === JOURNEY_STAGES.length - 1 ? 'not-allowed' : 'pointer',
                  }}
                >
                  Next Stage →
                </button>
              </div>
            </div>

            {/* 3 Detail Columns: What we Inspect, Identify, & Deliver */}
            <div className="lg:col-span-7" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
              {/* Column 1: What We Inspect */}
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.5)',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                  What We Inspect
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeStage.inspect.map((item) => (
                    <div key={item} style={{ fontSize: '0.8125rem', color: '#cbd5e1', lineHeight: 1.4 }}>
                      • {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: What We Identify */}
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.5)',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                  What We Identify
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeStage.identify.map((item) => (
                    <div key={item} style={{ fontSize: '0.8125rem', color: '#cbd5e1', lineHeight: 1.4 }}>
                      • {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 3: What You Receive */}
              <div
                style={{
                  background: 'rgba(0, 255, 102, 0.05)',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid rgba(0, 255, 102, 0.2)',
                }}
              >
                <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#00ff66', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                  What Client Receives
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeStage.receive.map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.8125rem', color: '#ffffff', lineHeight: 1.4 }}>
                      <CheckCircle2 size={14} color="#00ff66" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
