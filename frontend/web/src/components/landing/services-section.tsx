/**
 * @file components/landing/services-section.tsx
 * @description 4 Large Interactive Audit Cards with hover distortion, glow effects, and scope detail modal triggers.
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES_DATA, ServiceItem } from '@/constants/landing-data';
import { ShieldCheck, FileCheck, Cpu, Compass, ArrowRight, CheckCircle2, X } from 'lucide-react';

interface ServicesSectionProps {
  onOpenAuditModal: () => void;
}

export function ServicesSection({ onOpenAuditModal }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'security-audit':
        return <ShieldCheck size={28} color="#00ff66" />;
      case 'compliance-audit':
        return <FileCheck size={28} color="#06b6d4" />;
      case 'devops-audit':
        return <Cpu size={28} color="#38bdf8" />;
      case 'project-onboarding':
        return <Compass size={28} color="#8b5cf6" />;
      default:
        return <ShieldCheck size={28} color="#00ff66" />;
    }
  };

  return (
    <section
      id="services"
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
        <div style={{ marginBottom: '64px', maxWidth: '780px' }}>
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
            [ CORE CAPABILITIES ]
          </div>
          <h2
            style={{
              fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              lineHeight: 1.1,
              marginBottom: '20px',
            }}
          >
            ONE AUDIT LAYER FOR YOUR ENTIRE TECH STACK
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              lineHeight: 1.6,
            }}
          >
            From raw application code to production cloud networks, our non-invasive automated auditing engine turns complex technical environments into secure, compliant, audit-ready projects.
          </p>
        </div>

        {/* 4 Large Interactive Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
          className="lg:grid-cols-2"
        >
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                borderRadius: '16px',
                background: 'rgba(10, 13, 20, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '36px',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                transition: 'border-color 300ms ease, box-shadow 300ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.4)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 255, 102, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onClick={() => setSelectedService(service)}
            >
              {/* Card Top Row: Number & Icon */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '24px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: 'rgba(255, 255, 255, 0.15)',
                    }}
                  >
                    {service.number}
                  </span>
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {getServiceIcon(service.id)}
                  </div>
                </div>

                <div
                  style={{
                    display: 'inline-block',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: 'rgba(0, 255, 102, 0.08)',
                    color: '#00ff66',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    fontFamily: 'JetBrains Mono, monospace',
                    marginBottom: '16px',
                  }}
                >
                  {service.badge}
                </div>

                <h3
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#ffffff',
                    marginBottom: '12px',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.938rem',
                    color: '#94a3b8',
                    lineHeight: 1.6,
                    marginBottom: '24px',
                  }}
                >
                  {service.shortDesc}
                </p>
              </div>

              {/* Tags & Action Button */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '24px',
                  }}
                >
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        fontSize: '0.75rem',
                        color: '#cbd5e1',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      color: '#00ff66',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    View Scope & Deliverables <ArrowRight size={15} />
                  </span>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    {service.metrics.map((m) => (
                      <div key={m.label} style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.938rem', fontWeight: 800, color: '#ffffff' }}>
                          {m.value}
                        </div>
                        <div style={{ fontSize: '0.6875rem', color: '#64748b' }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(5, 6, 8, 0.85)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              style={{
                width: '100%',
                maxWidth: '680px',
                background: '#0a0d14',
                border: '1px solid rgba(0, 255, 102, 0.3)',
                borderRadius: '20px',
                padding: '36px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 255, 102, 0.2)',
                position: 'relative',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '10px',
                    background: 'rgba(0, 255, 102, 0.1)',
                  }}
                >
                  {getServiceIcon(selectedService.id)}
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#00ff66', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
                    SCOPE BREAKDOWN {selectedService.number}
                  </span>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
                {selectedService.fullDesc}
              </p>

              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                Deliverables & Inspection Checklist
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
                {selectedService.deliverables.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <CheckCircle2 size={18} color="#00ff66" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.938rem', color: '#cbd5e1' }}>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onOpenAuditModal();
                  }}
                  style={{
                    flex: 1,
                    padding: '14px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #00ff66, #00d654)',
                    color: '#050608',
                    fontWeight: 800,
                    fontSize: '0.938rem',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Configure This Audit →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
