/**
 * @file app/layout.tsx
 * @description Root layout for the entire application.
 *
 * Purpose: Provides HTML structure, fonts, global styles, metadata, and AuthProvider context.
 * SEO: Title, description, and Open Graph meta tags.
 */

import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  title: {
    default: 'SystemAudit — AI-Powered Security Audit Platform',
    template: '%s | SystemAudit',
  },
  description:
    'Comprehensive security auditing platform with OWASP compliance, vulnerability scanning, and AI-powered recommendations.',
  keywords: ['security audit', 'OWASP', 'vulnerability scanning', 'DevlupSoft'],
  authors: [{ name: 'DevlupSoft Technologies' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'SystemAudit',
    title: 'SystemAudit — AI-Powered Security Audit Platform',
    description:
      'Comprehensive security auditing platform with OWASP compliance, vulnerability scanning, and AI-powered recommendations.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
