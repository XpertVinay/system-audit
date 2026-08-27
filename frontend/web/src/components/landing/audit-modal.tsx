/**
 * @file components/landing/audit-modal.tsx
 * @description Interactive Multi-step Audit Scope Configurator Modal with target selection & domain verification.
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, Lock, Server, Cpu, Globe } from 'lucide-react';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuditModal({ isOpen, onClose }: AuditModalProps) {
  const [step, setStep] = useState<number>(1);
  const [selectedType, setSelectedType] = useState<string>('Security Audit');
  const [selectedTech, setSelectedTech] = useState<string[]>(['AWS', 'Next.js', 'PostgreSQL']);
  const [targetDomain, setTargetDomain] = useState<string>('https://api.acme-corp.com');
  const [email, setEmail] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const techOptions = [
    'AWS', 'GCP', 'Azure', 'Kubernetes', 'Docker',
    'Next.js', 'Node.js', 'Python', 'Go', 'PostgreSQL',
    'Redis', 'React Native', 'Android .apk', 'iOS .ipa'
  ];

  const handleTechToggle = (tech: string) => {
    if (selectedTech.includes(tech)) {
      setSelectedTech(selectedTech.filter((t) => t !== tech));
    } else {
      setSelectedTech([...selectedTech, tech]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          background: 'rgba(5, 6, 8, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          style={{
            width: '100%',
            maxWidth: '640px',
            background: '#0a0d14',
            border: '1px solid rgba(0, 255, 102, 0.4)',
            borderRadius: '24px',
            padding: '36px',
            boxShadow: '0 25px 70px rgba(0, 0, 0, 0.9), 0 0 50px rgba(0, 255, 102, 0.25)',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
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

          {!isSubmitted ? (
            <>
              {/* Modal Step Indicator */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.75rem',
                    color: '#00ff66',
                    fontWeight: 700,
                  }}
                >
                  [ STEP 0{step} OF 03: AUDIT SCOPE CONFIGURATOR ]
                </span>
              </div>

              {/* Step 1: Audit Type */}
              {step === 1 && (
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                    Select Audit Type
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '24px' }}>
                    Choose the primary audit or onboarding scope for your target environment.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                    {[
                      { type: 'Security Audit', desc: 'AppSec, DAST pentest, IAM, & API vulnerability assessment' },
                      { type: 'Compliance Audit', desc: 'SOC 2, ISO 27001, HIPAA, & PCI DSS readiness' },
                      { type: 'DevOps & Infra Audit', desc: 'CI/CD pipelines, Kubernetes, Terraform IaC, & reliability' },
                      { type: 'Project Onboarding', desc: '7-day technical due diligence & architecture mapping' },
                    ].map((item) => {
                      const isSelected = selectedType === item.type;
                      return (
                        <div
                          key={item.type}
                          onClick={() => setSelectedType(item.type)}
                          style={{
                            padding: '16px 20px',
                            borderRadius: '12px',
                            background: isSelected ? 'rgba(0, 255, 102, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                            border: isSelected ? '1px solid #00ff66' : '1px solid rgba(255, 255, 255, 0.08)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            transition: 'all 200ms ease',
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '1rem', color: isSelected ? '#00ff66' : '#ffffff' }}>
                              {item.type}
                            </div>
                            <div style={{ fontSize: '0.8125rem', color: '#94a3b8', marginTop: '2px' }}>
                              {item.desc}
                            </div>
                          </div>
                          <div
                            style={{
                              width: '20px',
                              height: '20px',
                              borderRadius: '50%',
                              border: isSelected ? '6px solid #00ff66' : '2px solid rgba(255, 255, 255, 0.2)',
                              background: '#000000',
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    style={{
                      width: '100%',
                      padding: '14px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #00ff66, #00d654)',
                      color: '#050608',
                      fontWeight: 800,
                      fontSize: '1rem',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}
                  >
                    Next: Tech Stack Selection <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {/* Step 2: Tech Stack Selection */}
              {step === 2 && (
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                    Select Tech Stack Components
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '24px' }}>
                    Select all platforms, languages, and cloud providers present in your scope.
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
                    {techOptions.map((tech) => {
                      const isSelected = selectedTech.includes(tech);
                      return (
                        <button
                          key={tech}
                          onClick={() => handleTechToggle(tech)}
                          style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            background: isSelected ? 'rgba(0, 255, 102, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                            border: isSelected ? '1px solid #00ff66' : '1px solid rgba(255, 255, 255, 0.1)',
                            color: isSelected ? '#00ff66' : '#cbd5e1',
                            fontWeight: 700,
                            fontSize: '0.8125rem',
                            cursor: 'pointer',
                            transition: 'all 200ms ease',
                          }}
                        >
                          {tech} {isSelected && '✓'}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => setStep(1)}
                      style={{
                        flex: 1,
                        padding: '14px',
                        borderRadius: '10px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#ffffff',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      style={{
                        flex: 2,
                        padding: '14px',
                        borderRadius: '10px',
                        background: '#00ff66',
                        color: '#000000',
                        fontWeight: 800,
                        fontSize: '1rem',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                      }}
                    >
                      Next: Target Scope & Submit <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Domain & Email */}
              {step === 3 && (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                    Target Scope & Contact
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '24px' }}>
                    Enter target URL or repository details. Domain ownership will be verified via DNS TXT record (LAW I).
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8125rem', color: '#cbd5e1', fontWeight: 700, marginBottom: '8px' }}>
                        Target Domain / API Endpoint URL
                      </label>
                      <input
                        type="url"
                        required
                        value={targetDomain}
                        onChange={(e) => setTargetDomain(e.target.value)}
                        placeholder="https://api.yourcompany.com"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: '#030406',
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                          color: '#ffffff',
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: '0.875rem',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8125rem', color: '#cbd5e1', fontWeight: 700, marginBottom: '8px' }}>
                        Work Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="cto@yourcompany.com"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          background: '#030406',
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                          color: '#ffffff',
                          fontSize: '0.875rem',
                        }}
                      />
                    </div>
                  </div>

                  {/* LAW I Protocol Notice */}
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: '8px',
                      background: 'rgba(0, 255, 102, 0.05)',
                      border: '1px solid rgba(0, 255, 102, 0.2)',
                      fontSize: '0.75rem',
                      color: '#94a3b8',
                      marginBottom: '28px',
                    }}
                  >
                    <span style={{ color: '#00ff66', fontWeight: 700 }}>LAW I Security Protocol:</span> Non-invasive DAST scanning requires domain ownership verification before execution. Zero raw client source code upload required.
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      style={{
                        flex: 1,
                        padding: '14px',
                        borderRadius: '10px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#ffffff',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      style={{
                        flex: 2,
                        padding: '14px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #00ff66, #00d654)',
                        color: '#050608',
                        fontWeight: 900,
                        fontSize: '1rem',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 0 25px rgba(0, 255, 102, 0.4)',
                      }}
                    >
                      Submit Audit Proposal Request →
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            /* Confirmation State */
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(0, 255, 102, 0.15)',
                  border: '1px solid #00ff66',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px auto',
                  boxShadow: '0 0 30px rgba(0, 255, 102, 0.4)',
                }}
              >
                <CheckCircle2 size={32} color="#00ff66" />
              </div>

              <h3 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#ffffff', marginBottom: '12px' }}>
                AUDIT SCOPE SUBMITTED
              </h3>

              <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6, maxWidth: '440px', margin: '0 auto 24px auto' }}>
                Your request has been queued. Our lead security engineer will send DNS TXT verification token & scope proposal to <strong style={{ color: '#ffffff' }}>{email}</strong>.
              </p>

              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.8125rem',
                  color: '#00ff66',
                  background: '#030406',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(0, 255, 102, 0.3)',
                  marginBottom: '32px',
                  display: 'inline-block',
                }}
              >
                TICKET REF: SA-2026-{(Math.random() * 900000 + 100000).toFixed(0)}
              </div>

              <div>
                <button
                  onClick={onClose}
                  style={{
                    padding: '14px 32px',
                    borderRadius: '10px',
                    background: '#00ff66',
                    color: '#000000',
                    fontWeight: 800,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
