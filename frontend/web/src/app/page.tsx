/**
 * @file app/page.tsx
 * @description Master single-page enterprise SaaS homepage for SystemAudit.
 *
 * Visual aesthetic: Dark cybersecurity command center + developer tool aesthetic (#050608, electric green #00ff66, cyan, violet).
 * Motion: Motion-heavy GSAP/Framer Motion scroll transitions, canvas nodes visualizer, terminal log streams, interactive findings explorer.
 */

'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/landing/navbar';
import { HeroSection } from '@/components/landing/hero-section';
import { ServicesSection } from '@/components/landing/services-section';
import { AuditJourneySection } from '@/components/landing/audit-journey-section';
import { DashboardSection } from '@/components/landing/dashboard-section';
import { ComplianceSection } from '@/components/landing/compliance-section';
import { FindingsSection } from '@/components/landing/findings-section';
import { OnboardingSection } from '@/components/landing/onboarding-section';
import { WhyUsSection } from '@/components/landing/why-us-section';
import { FinalCTASection } from '@/components/landing/final-cta-section';
import { AuditModal } from '@/components/landing/audit-modal';

export default function SystemAuditLandingPage() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);

  const handleOpenModal = () => setIsAuditModalOpen(true);
  const handleCloseModal = () => setIsAuditModalOpen(false);

  return (
    <div style={{ background: '#050608', color: '#f8fafc', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Navigation */}
      <Navbar onOpenAuditModal={handleOpenModal} />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* 1. Dramatic Full-Screen Hero */}
        <HeroSection onOpenAuditModal={handleOpenModal} />

        {/* 2. Services Section: 4 Interactive Audit Cards */}
        <ServicesSection onOpenAuditModal={handleOpenModal} />

        {/* 3. Pinned Storytelling Pipeline: Discover to Handover */}
        <AuditJourneySection />

        {/* 4. Command Center Telemetry & Live Terminal Stream */}
        <DashboardSection />

        {/* 5. Framework Matrix & Compliance Coverage Engine */}
        <ComplianceSection />

        {/* 6. Interactive Vulnerability Findings Explorer */}
        <FindingsSection />

        {/* 7. Project Onboarding Before / After Scrubbing Visualizer */}
        <OnboardingSection />

        {/* 8. Manifesto & Engineering Principles */}
        <WhyUsSection />

        {/* 9. Final Call to Action & Illuminated Network Grid Footer */}
        <FinalCTASection onOpenAuditModal={handleOpenModal} />
      </main>

      {/* Interactive Audit Scope Configurator Modal */}
      <AuditModal isOpen={isAuditModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
