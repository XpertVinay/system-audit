/**
 * @file app/(dashboard)/layout.tsx
 * @description Dashboard shell layout wrapping pages with AuthProvider, Sidebar, and Header.
 */

'use client';

import React from 'react';
import { AuthProvider } from '@/lib/auth/auth-context';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Header />
          <main id="main-content" style={{ flex: 1, padding: '32px' }}>
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
