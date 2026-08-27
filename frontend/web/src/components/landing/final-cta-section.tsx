/**
 * @file components/landing/final-cta-section.tsx
 * @description Final CTA section with animated network grid turning green on scroll, main action buttons, and platform footer.
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, CheckCircle2, Lock, Terminal, Activity } from 'lucide-react';

interface FinalCTASectionProps {
  onOpenAuditModal: () => void;
}

export function FinalCTASection({ onOpenAuditModal }: FinalCTASectionProps) {
  return (
    <footer
      style={{
        position: 'relative',
        background: '#030406',
        borderTop: '1px solid rgba(0, 255, 102, 0.2)',
        overflow: 'hidden',
        paddingTop: '120px',
        paddingBottom: '40px',
      }}
      className="bg-cyber-grid radial-spotlight"
    >
      {/* Background Animated Nodes Array */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.15,
          pointerEvents: 'none',
          backgroundImage: 'radial-gradient(#00ff66 1.5px, transparent 1.5px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 24px',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Main Final CTA Card Box */}
        <div
          style={{
            borderRadius: '28px',
            background: 'rgba(10, 13, 20, 0.9)',
            border: '1px solid rgba(0, 255, 102, 0.4)',
            padding: '64px 40px',
            textAlign: 'center',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 50px rgba(0, 255, 102, 0.2)',
            marginBottom: '96px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              background: 'rgba(0, 255, 102, 0.1)',
              border: '1px solid rgba(0, 255, 102, 0.3)',
              marginBottom: '28px',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff66', boxShadow: '0 0 10px #00ff66' }} className="pulse-lime" />
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', fontWeight: 700, color: '#00ff66' }}>
              [ ALL NODES: VERIFIED SECURE & AUDIT-READY ]
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              lineHeight: 1.1,
              maxWidth: '900px',
              margin: '0 auto 32px auto',
            }}
          >
            KNOW WHAT'S AT RISK.<br />
            KNOW WHAT TO FIX.<br />
            <span
              style={{
                background: 'linear-gradient(135deg, #00ff66, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              KNOW WHEN YOU'RE READY.
            </span>
          </h2>

          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              maxWidth: '560px',
              margin: '0 auto 40px auto',
              lineHeight: 1.6,
            }}
          >
            Start your non-invasive security, compliance, or DevOps audit today. Zero source code uploads, zero production friction.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(0, 255, 102, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenAuditModal}
              style={{
                padding: '18px 40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #00ff66, #00d654)',
                color: '#050608',
                fontWeight: 900,
                fontSize: '1.0625rem',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 0 30px rgba(0, 255, 102, 0.4)',
              }}
            >
              Start Your Assessment <ArrowRight size={20} />
            </motion.button>

            <a
              href="mailto:contact@systemaudit.io"
              style={{
                padding: '18px 32px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '1.0625rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.4)';
                e.currentTarget.style.color = '#00ff66';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              Talk to an Expert
            </a>
          </div>
        </div>

        {/* Bottom Platform Footer Navigation & Metadata */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '40px',
            paddingBottom: '40px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
          className="md:grid-cols-12"
        >
          {/* Brand Col */}
          <div className="md:col-span-5">
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: '#00ff66',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Shield size={18} color="#000000" />
              </div>
              <span style={{ fontSize: '1.125rem', fontWeight: 900, color: '#ffffff' }}>
                SYSTEM<span style={{ color: '#00ff66' }}>AUDIT</span>
              </span>
            </Link>

            <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.6, maxWidth: '360px', marginBottom: '20px' }}>
              Enterprise security, compliance readiness, DevOps audits, and technical project onboarding without source code exposure.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#00ff66', fontFamily: 'JetBrains Mono, monospace' }}>
              <Activity size={14} />
              <span>[ ALL SYSTEMS OPERATIONAL — LATENCY 14ms ]</span>
            </div>
          </div>

          {/* Quick Links (7 cols) */}
          <div className="md:col-span-7" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            <div>
              <h4 style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.05em' }}>
                Services
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem', color: '#94a3b8' }}>
                <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>Security Audit</a></li>
                <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>Compliance Audit</a></li>
                <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>DevOps & Infra</a></li>
                <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>Project Onboarding</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.05em' }}>
                Frameworks
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem', color: '#94a3b8' }}>
                <li><a href="#compliance" style={{ color: 'inherit', textDecoration: 'none' }}>SOC 2 Type II</a></li>
                <li><a href="#compliance" style={{ color: 'inherit', textDecoration: 'none' }}>ISO 27001</a></li>
                <li><a href="#compliance" style={{ color: 'inherit', textDecoration: 'none' }}>HIPAA & GDPR</a></li>
                <li><a href="#compliance" style={{ color: 'inherit', textDecoration: 'none' }}>PCI DSS v4.0</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#ffffff', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.05em' }}>
                Platform
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem', color: '#94a3b8' }}>
                <li><Link href="/dashboard" style={{ color: 'inherit', textDecoration: 'none' }}>Command Center</Link></li>
                <li><Link href="/login" style={{ color: 'inherit', textDecoration: 'none' }}>Client Sign In</Link></li>
                <li><a href="#findings" style={{ color: 'inherit', textDecoration: 'none' }}>Findings Explorer</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright & Legal Row */}
        <div
          style={{
            paddingTop: '32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.75rem',
            color: '#64748b',
          }}
        >
          <div>
            © {new Date().getFullYear()} SystemAudit — DevlupSoft Technologies. All rights reserved. LAW I & LAW IV Compliant Platform.
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security Statement</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
