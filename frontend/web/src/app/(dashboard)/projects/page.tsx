/**
 * @file app/(dashboard)/projects/page.tsx
 * @description Assets & Targets UI featuring LAW I Non-Invasive Domain Verification Wizard.
 */

'use client';

import React, { useState } from 'react';
import {
  Server,
  Smartphone,
  ShieldCheck,
  Globe,
  FileCode,
  Key,
  Plus,
  CheckCircle2,
  AlertCircle,
  Copy,
} from 'lucide-react';

const TARGET_ASSETS = [
  {
    id: 'TGT-001',
    name: 'Acme Production API Gateway',
    url: 'https://api.acme-corp.com',
    type: 'Web DAST',
    icon: Server,
    verificationMethod: 'DNS TXT Record',
    verified: true,
    verifiedAt: '2026-08-20',
    dnsRecord: 'systemaudit-verification=sa_verify_998127391823719',
  },
  {
    id: 'TGT-002',
    name: 'Acme Mobile App iOS & Android',
    url: 'com.acme.mobileapp (v2.4)',
    type: 'Mobile Binary (APK/IPA)',
    icon: Smartphone,
    verificationMethod: 'SHA-256 Binary Digest',
    verified: true,
    verifiedAt: '2026-08-22',
    dnsRecord: 'a891f73b9e11c2... (Binary SHA-256 Hash)',
  },
];

export default function ProjectsPage() {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'dns' | 'meta' | 'token'>('dns');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header */}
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
            Assets & Audit Targets
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
            Zero-Trust & Non-Invasive Domain Scope Verification Protocol (**LAW I Protocol**).
          </p>
        </div>
        <button
          onClick={() => setShowVerificationModal(true)}
          style={{
            background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
            color: '#ffffff',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            padding: '10px 20px',
            fontSize: '0.8125rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)',
          }}
        >
          <Plus size={16} /> Add & Verify Target
        </button>
      </div>

      {/* Target Assets Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '20px',
        }}
      >
        {TARGET_ASSETS.map((asset) => {
          const Icon = asset.icon;
          return (
            <div key={asset.id} className="glass-panel glass-panel-hover" style={{ padding: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: 'rgba(6, 182, 212, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={20} color="#06b6d4" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc' }}>
                      {asset.name}
                    </h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                      {asset.type}
                    </span>
                  </div>
                </div>
                <span className="severity-chip severity-pass">
                  <CheckCircle2 size={12} /> Verified
                </span>
              </div>

              <div
                style={{
                  background: 'var(--color-surface-3)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px',
                  fontFamily: 'monospace',
                  fontSize: '0.8125rem',
                  color: '#06b6d4',
                  marginBottom: '16px',
                }}
              >
                {asset.url}
              </div>

              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--color-text-muted)',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>Method: {asset.verificationMethod}</span>
                <span>Verified: {asset.verifiedAt}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* LAW I Non-Invasive Domain Verification Wizard Modal */}
      {showVerificationModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 14, 26, 0.85)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
          }}
        >
          <div
            className="glass-panel glow-border-cyan"
            style={{
              width: '540px',
              padding: '32px',
              background: 'var(--color-surface-elevated)',
              borderRadius: 'var(--radius-xl)',
            }}
          >
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc', marginBottom: '4px' }}>
              LAW I: Target Scope & Domain Ownership Verification
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
              You MUST verify target ownership BEFORE initiating any automated scan run.
            </p>

            {/* Verification Method Tabs */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                marginBottom: '20px',
                background: 'var(--color-surface)',
                padding: '4px',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <button
                onClick={() => setSelectedMethod('dns')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: 'var(--radius-sm)',
                  background: selectedMethod === 'dns' ? 'var(--color-primary)' : 'transparent',
                  color: selectedMethod === 'dns' ? '#ffffff' : 'var(--color-text-muted)',
                  border: 'none',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                DNS TXT Record
              </button>
              <button
                onClick={() => setSelectedMethod('meta')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: 'var(--radius-sm)',
                  background: selectedMethod === 'meta' ? 'var(--color-primary)' : 'transparent',
                  color: selectedMethod === 'meta' ? '#ffffff' : 'var(--color-text-muted)',
                  border: 'none',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                HTML Meta Tag
              </button>
              <button
                onClick={() => setSelectedMethod('token')}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: 'var(--radius-sm)',
                  background: selectedMethod === 'token' ? 'var(--color-primary)' : 'transparent',
                  color: selectedMethod === 'token' ? '#ffffff' : 'var(--color-text-muted)',
                  border: 'none',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Auth Token File
              </button>
            </div>

            {/* Instruction box */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--color-text-muted)',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                ADD THE FOLLOWING DNS TXT ENTRY TO YOUR DOMAIN:
              </label>
              <div
                style={{
                  background: '#050811',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px',
                  fontFamily: 'monospace',
                  fontSize: '0.8125rem',
                  color: '#38bdf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>systemaudit-verification=sa_verify_998127391823719</span>
                <Copy size={16} color="var(--color-text-muted)" style={{ cursor: 'pointer' }} />
              </div>
            </div>

            <div style={{ display: 'flex', justifySelf: 'flex-end', gap: '12px' }}>
              <button
                onClick={() => setShowVerificationModal(false)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-muted)',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 16px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => setShowVerificationModal(false)}
                style={{
                  background: 'linear-gradient(135deg, #06b6d4, #2563eb)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 20px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Check & Verify Ownership
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
