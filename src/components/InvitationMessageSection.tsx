import React from 'react';
import { motion } from 'motion/react';
import { PeacockFeatherOrnament, LuxuryDivider } from './Ornaments';
import { AmbientGlow } from './AmbientGlow';
import { useLanguage } from '../context/LanguageContext';

export const InvitationMessageSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="invitation-message-section"
      className="relative h-screen h-[100dvh] snap-start flex flex-col items-center justify-center py-8 sm:py-12 px-4 sm:px-8 md:px-16 bg-[#340C15] text-[#F7F0E5] overflow-x-hidden overflow-y-auto border-t border-b border-[#B8892E]/15"
    >
      {/* Background Radial Glow with breathing animation */}
      <AmbientGlow size={560} duration={9} />

      {/* Background Subtle Peacock Silhouette */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <path d="M400 0C400 0 350 150 200 200C100 233 0 400 0 400" stroke="#B8892E" strokeWidth="1.5" />
          <path d="M400 50C400 50 360 180 230 220C150 245 50 400 50 400" stroke="#B8892E" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Decorative Outer Inset Line for Royal Dark Editorial Aesthetic */}
      <div className="absolute inset-6 sm:inset-10 md:inset-16 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
        
        {/* Subtle Corner Markers */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#B8892E]/60" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#B8892E]/60" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#B8892E]/60" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#B8892E]/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Peacock Motif Header Accent */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4"
        >
          <PeacockFeatherOrnament size={48} color="#B8892E" />
        </motion.div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4"
        >
          <span className="font-cinzel text-xs sm:text-sm tracking-[0.4em] text-[#B8892E] uppercase">
            {t.withJoy}
          </span>
        </motion.div>

        {/* Elegant Gold Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Formal Invitation Verse */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="max-w-2xl mx-auto my-8 space-y-3"
        >
          <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#F7F0E5]/90 font-light leading-relaxed italic">
            &ldquo;{t.invitationVerse1}
          </p>
          <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#F7F0E5]/90 font-light leading-relaxed italic">
            {t.invitationVerse2}
          </p>
          <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-gold-gradient font-normal leading-relaxed italic">
            {t.invitationVerse3}&rdquo;
          </p>
        </motion.div>

        {/* Delicate Ornamental Line */}
        <div className="w-16 h-[1px] bg-[#B8892E]/40 my-4" />

        {/* Couple Names - Luxury Foil Gold Gradient */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="space-y-1.5 mt-4"
        >
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-gold-gradient tracking-wide">
            {t.groomName}
          </h2>
          <div className="font-serif-luxury italic text-xl sm:text-2xl text-[#B8892E] font-normal">
            &amp;
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-gold-gradient tracking-wide">
            {t.brideName}
          </h2>
        </motion.div>

        {/* Subtle Supporting Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 pt-6 border-t border-[#B8892E]/20 max-w-md w-full"
        >
          <p className="font-cinzel text-xs tracking-[0.3em] text-[#B8892E] uppercase">
            {t.subEventTitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

