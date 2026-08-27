/**
 * @file components/landing/why-us-section.tsx
 * @description Typography-driven "Why Us" section with sequential statement reveals & 6 core engineering principles cards.
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WHY_US_PRINCIPLES } from '@/constants/landing-data';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export function WhyUsSection() {
  const statements = [
    "WE DON'T JUST FIND PROBLEMS.",
    "WE EXPLAIN THEM.",
    "WE PRIORITIZE THEM.",
    "WE HELP FIX THEM.",
    "WE VERIFY THE FIX.",
  ];

  return (
    <section
      id="why-us"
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
        {/* Bold Sequential Typography Statements */}
        <div style={{ marginBottom: '96px', maxWidth: '1000px' }}>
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
              marginBottom: '28px',
            }}
          >
            [ OUR OPERATING MANIFESTO ]
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {statements.map((statement, idx) => (
              <motion.h2
                key={statement}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                style={{
                  fontSize: 'clamp(1.75rem, 4.5vw, 3.75rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: idx === statements.length - 1 ? '#00ff66' : idx % 2 === 0 ? '#ffffff' : '#94a3b8',
                  textShadow: idx === statements.length - 1 ? '0 0 30px rgba(0, 255, 102, 0.4)' : 'none',
                }}
              >
                {statement}
              </motion.h2>
            ))}
          </div>
        </div>

        {/* 6 Supporting Principles Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {WHY_US_PRINCIPLES.map((principle, index) => (
            <motion.div
              key={principle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              style={{
                borderRadius: '16px',
                background: 'rgba(10, 13, 20, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 300ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.3)';
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 255, 102, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <div style={{ fontSize: '2.25rem', fontWeight: 900, color: '#00ff66', lineHeight: 1 }}>
                    {principle.stat}
                  </div>
                  <span style={{ fontSize: '0.6875rem', fontFamily: 'JetBrains Mono, monospace', color: '#64748b', fontWeight: 700 }}>
                    [{principle.statLabel}]
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                  {principle.title}
                </h3>

                <p style={{ fontSize: '0.938rem', color: '#94a3b8', lineHeight: 1.6 }}>
                  {principle.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
