/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OpeningCurtain } from './components/OpeningCurtain';
import { FloatingControls } from './components/FloatingControls';
import { HeroSection } from './components/HeroSection';
import { InvitationMessageSection } from './components/InvitationMessageSection';
import { ReceptionDetailsSection } from './components/ReceptionDetailsSection';
import { VenueSection } from './components/VenueSection';
import { LocationQrSection } from './components/LocationQrSection';
import { CoupleStorySection } from './components/CoupleStorySection';
import { CinematicPhotoSection } from './components/CinematicPhotoSection';
import { CountdownSection } from './components/CountdownSection';
import { RsvpSection } from './components/RsvpSection';
import { ClosingSection } from './components/ClosingSection';
import { RsvpModal } from './components/RsvpModal';
import { Toast } from './components/Toast';
import { GoldenFloatingParticles } from './components/GoldenFloatingParticles';
import { ScrollReveal } from './components/ScrollReveal';
import { FloralDivider } from './components/FloralDivider';

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  return (
    <div className="min-h-screen bg-[#3B0D18] text-[#F7F0E5] font-sans-clean relative selection:bg-[#B8892E]/30 selection:text-[#F7F0E5]">
      {/* Golden Floating Ambient Particles / Shimmer */}
      <GoldenFloatingParticles />

      {/* 1. Cinematic Opening Curtain / Unboxing Seal */}
      <OpeningCurtain
        isOpen={isInvitationOpen}
        onOpen={() => setIsInvitationOpen(true)}
      />

      {/* 2. Floating Discreet Action Bar & Menu */}
      <FloatingControls
        onOpenRsvp={() => setIsRsvpOpen(true)}
        onOpenCalendar={() => {
          const el = document.getElementById('rsvp-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        showToast={showToast}
      />

      {/* 3. Main Continuous Storytelling Canvas */}
      <main className="relative z-10">
        {/* Hero Section */}
        <HeroSection />

        {/* Invitation Message Section */}
        <ScrollReveal yOffset={50} duration={1.1}>
          <InvitationMessageSection />
        </ScrollReveal>

        {/* Reception Details Section */}
        <ScrollReveal yOffset={50} duration={1.1}>
          <ReceptionDetailsSection />
        </ScrollReveal>

        {/* Venue Section */}
        <ScrollReveal yOffset={50} duration={1.1}>
          <VenueSection />
        </ScrollReveal>

        {/* Engraved Indian Floral Motif Divider */}
        <ScrollReveal yOffset={25} duration={0.9} amount={0.3}>
          <FloralDivider />
        </ScrollReveal>

        {/* Location QR Code Section */}
        <ScrollReveal yOffset={50} duration={1.1}>
          <LocationQrSection />
        </ScrollReveal>

        {/* Engraved Indian Floral Motif Divider */}
        <ScrollReveal yOffset={25} duration={0.9} amount={0.3}>
          <FloralDivider />
        </ScrollReveal>

        {/* Couple Story Section */}
        <ScrollReveal yOffset={50} duration={1.1}>
          <CoupleStorySection />
        </ScrollReveal>

        {/* Cinematic Full-Width Photo Moment */}
        <ScrollReveal yOffset={50} duration={1.2}>
          <CinematicPhotoSection />
        </ScrollReveal>

        {/* Engraved Indian Floral Motif Divider */}
        <ScrollReveal yOffset={25} duration={0.9} amount={0.3}>
          <FloralDivider />
        </ScrollReveal>

        {/* Countdown Section */}
        <ScrollReveal yOffset={50} duration={1.1}>
          <CountdownSection />
        </ScrollReveal>

        {/* RSVP Section */}
        <ScrollReveal yOffset={50} duration={1.1}>
          <RsvpSection
            onOpenRsvpModal={() => setIsRsvpOpen(true)}
            showToast={showToast}
          />
        </ScrollReveal>

        {/* Final Closing Section & Royal Peacock Reveal */}
        <ScrollReveal yOffset={50} duration={1.2}>
          <ClosingSection />
        </ScrollReveal>
      </main>

      {/* RSVP Modal Dialog */}
      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        onSubmitted={() => showToast('Presence Confirmed with Joy')}
      />

      {/* Toast Feedback */}
      <Toast message={toastMessage} />
    </div>
  );
}
