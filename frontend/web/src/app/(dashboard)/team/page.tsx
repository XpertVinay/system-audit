/**
 * @file app/(dashboard)/team/page.tsx
 * @description Team Management & LAW III Forward Deployed Engineer (FDE) Access Control.
 */

'use client';

import React, { useState } from 'react';
import { Users, UserPlus, Shield, Clock, Lock, CheckCircle2, AlertTriangle, Key } from 'lucide-react';

const TEAM_MEMBERS = [
  {
    id: 'MEM-001',
    name: 'Vinay Kumar',
    email: 'vinay@acme-corp.com',
    role: 'Org Admin',
    status: 'Active',
    joined: '2026-01-15',
  },
  {
    id: 'MEM-002',
    name: 'Alex Rivera',
    email: 'alex.r@acme-corp.com',
    role: 'Security Engineer',
    status: 'Active',
    joined: '2026-03-10',
  },
];

const FDE_ENGAGEMENTS = [
  {
    id: 'FDE-8801',
    engineer: 'FDE Remediation Specialist #4',
    scope: 'Project: Acme Production API (BOLA Fix)',
    status: 'Active Engagement',
    expiresIn: '48 hours (Auto-Revoke)',
    accessLevel: 'Scoped Read-Write to src/modules/users',
  },
];

export default function TeamPage() {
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
            Team & FDE Access Management
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '4px' }}>
            Manage organization members and time-bounded Forward Deployed Engineer (**LAW III Protocol**).
          </p>
        </div>
        <button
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
          }}
        >
          <UserPlus size={16} /> Invite Team Member
        </button>
      </div>

      {/* LAW III FDE Scoped Access Manager Panel */}
      <div className="glass-panel glow-border-violet" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Shield size={22} color="#8b5cf6" />
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#f8fafc' }}>
              LAW III: Forward Deployed Engineer (FDE) Protocol
            </h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
              Least-privilege time-bounded scoped access for external security fix engineers.
            </p>
          </div>
        </div>

        {FDE_ENGAGEMENTS.map((fde) => (
          <div
            key={fde.id}
            style={{
              background: 'var(--color-surface-3)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="severity-chip severity-pass">{fde.status}</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f8fafc' }}>
                  {fde.engineer}
                </span>
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                Scope: {fde.scope} • Access: {fde.accessLevel}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.75rem',
                  color: '#f59e0b',
                  fontWeight: 600,
                }}
              >
                <Clock size={14} /> {fde.expiresIn}
              </div>
              <button
                style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#ef4444',
                  borderRadius: 'var(--radius-sm)',
                  padding: '6px 12px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Revoke Access Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Member Management Table */}
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--color-border)' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc' }}>
            Organization Team Members
          </h3>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(15, 23, 42, 0.6)' }}>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                MEMBER
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                ROLE
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                STATUS
              </th>
              <th style={{ padding: '16px 20px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                JOINED
              </th>
            </tr>
          </thead>
          <tbody>
            {TEAM_MEMBERS.map((member) => (
              <tr key={member.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '16px 20px' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f8fafc' }}>
                    {member.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {member.email}
                  </div>
                </td>
                <td style={{ padding: '16px 20px', fontSize: '0.8125rem', color: '#06b6d4', fontWeight: 600 }}>
                  {member.role}
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <span className="severity-chip severity-pass">{member.status}</span>
                </td>
                <td style={{ padding: '16px 20px', fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                  {member.joined}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
