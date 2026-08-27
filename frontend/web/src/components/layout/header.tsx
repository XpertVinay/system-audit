/**
 * @file components/layout/header.tsx
 * @description Dashboard header component with search, quick scan CTA, and notifications.
 */

'use client';

import React from 'react';
import { Search, Bell, ShieldAlert, Zap, User, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/auth/use-auth';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header
      style={{
        height: 'var(--header-height)',
        background: 'rgba(17, 24, 39, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        position: 'sticky',
        top: 0,
        zIndex: 30,
      }}
    >
      {/* Search Input Bar */}
      <div style={{ position: 'relative', width: '380px' }}>
        <Search
          size={16}
          color="var(--color-text-muted)"
          style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
        />
        <input
          type="text"
          placeholder="Search audits, targets, or status... (Cmd + K)"
          style={{
            width: '100%',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-full)',
            padding: '8px 16px 8px 40px',
            fontSize: '0.8125rem',
            color: 'var(--color-text)',
            outline: 'none',
            transition: 'all var(--duration-micro) var(--ease-standard)',
          }}
        />
      </div>

      {/* Action Controls & Notifications */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Quick Scan CTA Button */}
        <button
          style={{
            background: 'linear-gradient(135deg, #06b6d4, #2563eb)',
            color: '#ffffff',
            border: 'none',
            borderRadius: 'var(--radius-full)',
            padding: '8px 18px',
            fontSize: '0.8125rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)',
            transition: 'transform 0.15s ease',
          }}
        >
          <Zap size={15} color="#ffffff" />
          Run New Scan
        </button>

        {/* Real-time Threat Alert Notification Counter */}
        <div
          style={{
            position: 'relative',
            background: 'var(--color-surface-3)',
            border: '1px solid var(--color-border)',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Bell size={18} color="var(--color-text-muted)" />
          <span
            style={{
              position: 'absolute',
              top: '2px',
              right: '2px',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: '#ef4444',
              color: '#ffffff',
              fontSize: '0.625rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)',
            }}
          >
            3
          </span>
        </div>

        {/* Security Status Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(34, 197, 94, 0.12)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: '#22c55e',
          }}
        >
          <ShieldAlert size={14} color="#22c55e" />
          Zero-Trust Active
        </div>

        {/* User Profile & Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            title={user?.name ?? 'User profile'}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--color-surface-3)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <User size={18} color="var(--color-text-muted)" />
          </div>

          <button
            onClick={() => void logout()}
            title="Log out of SystemAudit"
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              borderRadius: 'var(--radius-md)',
              padding: '6px 12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};
