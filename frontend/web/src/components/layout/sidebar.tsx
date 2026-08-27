/**
 * @file components/layout/sidebar.tsx
 * @description Dashboard sidebar navigation for Cybernetic Vanguard (SystemAudit).
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  LayoutDashboard,
  FolderKanban,
  FileCheck,
  Bug,
  Scale,
  FileSpreadsheet,
  Bell,
  Settings,
  Users,
  Building2,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/use-auth';

const NAV_GROUPS = [
  {
    title: 'MAIN MODULES',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Security Audits', href: '/audits', icon: FileCheck },
      { label: 'Assets & Targets', href: '/projects', icon: FolderKanban },
      { label: 'Vulnerabilities', href: '/findings', icon: Bug },
      { label: 'Compliance & OWASP', href: '/compliance', icon: Scale },
      { label: 'Reports & Analytics', href: '/reports', icon: FileSpreadsheet },
    ],
  },
  {
    title: 'ADMINISTRATION',
    items: [
      { label: 'Alerts & Events', href: '/alerts', icon: Bell },
      { label: 'Team & FDE Access', href: '/team', icon: Users },
      { label: 'Settings & APIs', href: '/settings', icon: Settings },
    ],
  },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside
      style={{
        width: 'var(--sidebar-width)',
        minHeight: '100vh',
        background: 'var(--color-surface-2)',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 16px',
        zIndex: 40,
      }}
    >
      {/* Brand Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 12px 20px 12px',
          borderBottom: '1px solid var(--color-border)',
          marginBottom: '20px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Shield size={22} color="#ffffff" />
        </div>
        <div style={{ overflow: 'hidden' }}>
          <h2
            style={{
              fontSize: '1rem',
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
            }}
          >
            Cybernetic Vanguard
          </h2>
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-primary)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            SystemAudit Engine
          </span>
        </div>
      </div>

      {/* Workspace / Org Switcher */}
      <div
        style={{
          background: 'var(--color-surface-3)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '10px 12px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Building2 size={16} color="var(--color-primary)" />
          <div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#f8fafc' }}>
              Acme Corp Security
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
              Enterprise Org
            </div>
          </div>
        </div>
        <ChevronDown size={16} color="var(--color-text-muted)" />
      </div>

      {/* Navigation Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <div
              style={{
                fontSize: '0.6875rem',
                fontWeight: 700,
                color: 'var(--color-text-dim)',
                letterSpacing: '0.08em',
                marginBottom: '8px',
                paddingLeft: '12px',
              }}
            >
              {group.title}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? '#ffffff' : 'var(--color-text-muted)',
                      background: isActive
                        ? 'linear-gradient(90deg, rgba(6, 182, 212, 0.18), rgba(139, 92, 246, 0.1))'
                        : 'transparent',
                      borderLeft: isActive
                        ? '3px solid var(--color-primary)'
                        : '3px solid transparent',
                      boxShadow: isActive ? '0 0 12px rgba(6, 182, 212, 0.15)' : 'none',
                      textDecoration: 'none',
                      transition: 'all var(--duration-micro) var(--ease-standard)',
                    }}
                  >
                    <Icon
                      size={18}
                      color={isActive ? 'var(--color-primary)' : 'var(--color-text-muted)'}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Administrator Footer */}
      <div
        style={{
          borderTop: '1px solid var(--color-border)',
          paddingTop: '16px',
          marginTop: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.875rem',
              fontWeight: 700,
              color: '#ffffff',
              flexShrink: 0,
            }}
          >
            {user?.name ? user.name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase() : 'VK'}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: '#f8fafc',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user?.name ?? 'Vinay Kumar'}
            </div>
            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--color-text-muted)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {user?.role ? user.role.replace('_', ' ').toUpperCase() : 'System Administrator'}
            </div>
          </div>
        </div>

        <button
          onClick={() => void logout()}
          title="Log out"
          style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            borderRadius: 'var(--radius-md)',
            width: '34px',
            height: '34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#ef4444',
            flexShrink: 0,
            transition: 'all 0.15s ease',
          }}
        >
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
};
