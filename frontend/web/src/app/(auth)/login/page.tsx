/**
 * @file app/(auth)/login/page.tsx
 * @description Login page with Google OAuth sign-in.
 *
 * Purpose: Premium login experience with social login button.
 * Design: Glassmorphism card, gradient accents, micro-animations.
 * SEO: Proper heading hierarchy with single h1.
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, Lock } from 'lucide-react';

/** Google OAuth login URL — proxied to auth-service via Next.js rewrites. */
const GOOGLE_AUTH_URL = '/api/v1/auth/google';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    window.location.href = GOOGLE_AUTH_URL;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] }}
    >
      {/* Login Card */}
      <div
        style={{
          background: 'rgba(30, 41, 59, 0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '40px 32px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), 0 0 40px rgba(37, 99, 235, 0.08)',
        }}
      >
        {/* Logo & Branding */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4, ease: [0, 0, 0.2, 1] }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              marginBottom: '20px',
              boxShadow: '0 0 24px rgba(37, 99, 235, 0.3)',
            }}
          >
            <Shield size={28} color="#ffffff" />
          </motion.div>

          <h1
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#f1f5f9',
              marginBottom: '8px',
              letterSpacing: '-0.01em',
            }}
          >
            Welcome to SystemAudit
          </h1>
          <p
            style={{
              fontSize: '0.875rem',
              color: '#94a3b8',
              lineHeight: 1.5,
            }}
          >
            Sign in to access your security audit dashboard
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
            margin: '24px 0',
          }}
        />

        {/* Google Sign-In Button */}
        <motion.button
          id="google-login-button"
          onClick={handleGoogleLogin}
          disabled={isLoading}
          whileHover={{ scale: 1.01, y: -1 }}
          whileTap={{ scale: 0.99 }}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '14px 24px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#f1f5f9',
            fontSize: '0.938rem',
            fontWeight: 600,
            cursor: isLoading ? 'wait' : 'pointer',
            transition: 'all 200ms ease',
            opacity: isLoading ? 0.7 : 1,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
          }}
        >
          {/* Google Icon SVG */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          {isLoading ? 'Redirecting...' : 'Continue with Google'}
          {!isLoading && <ArrowRight size={16} style={{ opacity: 0.5 }} />}
        </motion.button>

        {/* Security notice */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            marginTop: '24px',
            padding: '10px',
            borderRadius: '8px',
            background: 'rgba(37, 99, 235, 0.06)',
            border: '1px solid rgba(37, 99, 235, 0.1)',
          }}
        >
          <Lock size={13} color="#3b82f6" />
          <span
            style={{
              fontSize: '0.75rem',
              color: '#94a3b8',
              lineHeight: 1.4,
            }}
          >
            Secured with OAuth 2.0 — your password is never shared
          </span>
        </div>
      </div>

      {/* Footer */}
      <p
        style={{
          textAlign: 'center',
          marginTop: '24px',
          fontSize: '0.75rem',
          color: '#64748b',
        }}
      >
        © {new Date().getFullYear()} Businzo Technologies. All rights reserved.
      </p>
    </motion.div>
  );
}
