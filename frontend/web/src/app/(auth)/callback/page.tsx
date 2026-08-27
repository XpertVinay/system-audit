/**
 * @file app/(auth)/callback/page.tsx
 * @description OAuth callback handler page.
 *
 * Purpose: Receives the access token from the OAuth redirect,
 * stores it in memory, and redirects to the dashboard.
 */

'use client';

import { useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import { useAuthContext } from '../../../lib/auth/auth-context';

function CallbackContent() {
  const router = useRouter();
  const { refetchUser } = useAuthContext();

  useEffect(() => {
    async function completeAuth() {
      try {
        await refetchUser();
        router.replace('/');
      } catch (err) {
        console.error('OAuth callback completion failed:', err);
        router.replace('/login');
      }
    }

    void completeAuth();
  }, [router, refetchUser]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        padding: '40px',
      }}
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 2s ease-in-out infinite',
        }}
      >
        <Shield size={24} color="#ffffff" />
      </div>
      <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Authenticating...</p>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.95); }
        }
      `}</style>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
          Loading authentication...
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}
