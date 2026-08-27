/**
 * @file app/(dashboard)/findings/page.tsx
 * @description Findings catalog & BOLA Vulnerability Details drawer matching Stitch design Vuln Details screen.
 */

'use client';

import React, { useState } from 'react';
import {
  Bug,
  AlertTriangle,
  Terminal,
  UserCheck,
  CheckCircle,
  ExternalLink,
  Shield,
  FileCode,
  X,
  Send,
  Lock,
} from 'lucide-react';

const FINDINGS_DATA = [
  {
    id: 'VULN-101',
    title: 'Broken Object Level Authorization (BOLA)',
    severity: 'Critical',
    cvss: 9.8,
    category: 'OWASP A01:2025 - Broken Access Control',
    endpoint: 'https://api.acme-corp.com/v1/users/1042/profile',
    method: 'GET / POST',
    description:
      'Endpoint allows unauthenticated user session to access and mutate profile data of user ID 1042 by tempering URL parameter without authorization checks.',
    evidenceRequest: `GET /v1/users/1042/profile HTTP/1.1
Host: api.acme-corp.com
Authorization: Bearer eyJhbGciOiJIUzI1Ni... (User ID: 8820)
X-Tenant-ID: org_acme_prod`,
    evidenceResponse: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 1042,
  "name": "Jane Doe",
  "email": "jane.doe@acme-corp.com",
  "role": "OrgAdmin",
  "secretKeyHash": "$2b$10$eW..."
}`,
  },
  {
    id: 'VULN-102',
    title: 'Unrestricted Resource Consumption (DoS)',
    severity: 'High',
    cvss: 7.5,
    category: 'OWASP A04:2025 - Resource Abuse',
    endpoint: 'https://api.acme-corp.com/v1/reports/export',
    method: 'POST',
    description:
      'No rate limiting or query size restriction on PDF generation endpoint, causing CPU exhaustion when requesting large dataset exports.',
    evidenceRequest: `POST /v1/reports/export HTTP/1.1
Host: api.acme-corp.com
Content-Type: application/json

{ "limit": 100000000, "includeAuditLogs": true }`,
    evidenceResponse: `HTTP/1.1 504 Gateway Timeout
Server: nginx/1.25`,
  },
  {
    id: 'VULN-103',
    title: 'Stale TLS 1.0/1.1 Cipher Suite Enabled',
    severity: 'Medium',
    cvss: 5.3,
    category: 'OWASP A02:2025 - Cryptographic Weakness',
    endpoint: 'auth.acme-corp.com:443',
    method: 'TLS Handshake',
    description:
      'Server accepts legacy TLS 1.0 and 1.1 handshake connections, vulnerable to BEAST & POODLE downgrade attacks.',
    evidenceRequest: `nmap --script ssl-enum-ciphers -p 443 auth.acme-corp.com`,
    evidenceResponse: `TLSv1.0:
  ciphers:
    TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA (secp256r1) - D`,
  },
];

export default function FindingsPage() {
  const [selectedFinding, setSelectedFinding] = useState(FINDINGS_DATA[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [fdeAssigned, setFdeAssigned] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header */}
      <div>
        <h1
          style={{
            fontSize: '1.875rem',
            fontWeight: 800,
            color: '#f8fafc',
            letterSpacing: '-0.02em',
          }}
        >
          Vulnerabilities & Findings
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
          Interactive finding remediation catalog with live exploit terminals & LAW III FDE dispatch.
        </p>
      </div>

      {/* Main Datatable */}
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr
              style={{
                borderBottom: '1px solid var(--color-border)',
                background: 'rgba(15, 23, 42, 0.6)',
              }}
            >
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                SEVERITY & TITLE
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                OWASP CATEGORY
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                CVSS SCORE
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                AFFECTED ENDPOINT
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                ACTION
              </th>
            </tr>
          </thead>
          <tbody>
            {FINDINGS_DATA.map((finding) => {
              const isSelected = selectedFinding?.id === finding.id;

              return (
                <tr
                  key={finding.id}
                  onClick={() => {
                    setSelectedFinding(finding);
                    setIsDrawerOpen(true);
                  }}
                  style={{
                    borderBottom: '1px solid var(--color-border)',
                    background: isSelected ? 'rgba(6, 182, 212, 0.08)' : 'transparent',
                    cursor: 'pointer',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span
                        className={`severity-chip ${
                          finding.severity === 'Critical'
                            ? 'severity-critical pulse-critical'
                            : finding.severity === 'High'
                            ? 'severity-high'
                            : 'severity-medium'
                        }`}
                      >
                        {finding.severity}
                      </span>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f8fafc' }}>
                          {finding.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                          {finding.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '0.8125rem', color: '#f8fafc' }}>
                    {finding.category}
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: 800,
                        color: finding.cvss >= 9 ? '#ef4444' : '#f97316',
                      }}
                    >
                      {finding.cvss}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: '16px 20px',
                      fontSize: '0.8125rem',
                      fontFamily: 'monospace',
                      color: 'var(--color-primary)',
                    }}
                  >
                    {finding.endpoint}
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <button
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-primary)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '4px 10px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Inspect Evidence
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* BOLA Vulnerability Details Slide-out Drawer (Matching Stitch Desktop Screen) */}
      {isDrawerOpen && selectedFinding && (
        <div
          className="glass-panel glow-border-critical"
          style={{
            padding: '28px',
            background: 'var(--color-surface-elevated)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            position: 'relative',
          }}
        >
          {/* Close Drawer Button */}
          <button
            onClick={() => setIsDrawerOpen(false)}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>

          {/* Drawer Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span className="severity-chip severity-critical pulse-critical">
              {selectedFinding.severity} • CVSS {selectedFinding.cvss}
            </span>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
              {selectedFinding.category}
            </span>
          </div>

          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc' }}>
              {selectedFinding.title}
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '6px' }}>
              {selectedFinding.description}
            </p>
          </div>

          {/* Target Endpoint Info */}
          <div
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
              Target Endpoint:{' '}
              <span style={{ fontFamily: 'monospace', color: '#06b6d4', fontWeight: 700 }}>
                {selectedFinding.endpoint}
              </span>
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#8b5cf6' }}>
              Method: {selectedFinding.method}
            </span>
          </div>

          {/* Exploit Evidence Terminal Viewer */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: '#f8fafc',
              }}
            >
              <Terminal size={16} color="#06b6d4" /> Exploit Evidence Terminal Logs
            </div>
            <div className="terminal-container">
              <div style={{ color: '#64748b', marginBottom: '8px' }}>
                // Captured HTTP Request Payload
              </div>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{selectedFinding.evidenceRequest}</pre>
              <div style={{ color: '#64748b', margin: '12px 0 8px 0' }}>
                // Captured HTTP Response Payload
              </div>
              <pre style={{ margin: 0, color: '#22c55e', whiteSpace: 'pre-wrap' }}>
                {selectedFinding.evidenceResponse}
              </pre>
            </div>
          </div>

          {/* LAW III FDE Remediation Action Toolbar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '16px',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                style={{
                  background: '#22c55e',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 16px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <CheckCircle size={15} /> Resolve Finding
              </button>

              {/* LAW III FDE Access Assignment Button */}
              <button
                onClick={() => setFdeAssigned(true)}
                style={{
                  background: fdeAssigned
                    ? 'rgba(139, 92, 246, 0.2)'
                    : 'linear-gradient(135deg, #8b5cf6, #2563eb)',
                  border: fdeAssigned ? '1px solid #8b5cf6' : 'none',
                  color: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 16px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <UserCheck size={15} />
                {fdeAssigned ? 'FDE Assigned (Time-Bounded)' : 'Assign FDE Remediation (LAW III)'}
              </button>
            </div>

            <button
              style={{
                background: 'transparent',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
                borderRadius: 'var(--radius-md)',
                padding: '8px 16px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
            >
              <ExternalLink size={15} /> Create Jira Ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
