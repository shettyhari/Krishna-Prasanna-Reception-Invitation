import React from 'react';
import { motion } from 'motion/react';
import { RoyalPeacockEngraving, LuxuryDivider, RoyalMonogramSeal } from './Ornaments';
import { useLanguage } from '../context/LanguageContext';
import { weddingConfig } from '../config/weddingData';

export const ClosingSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer
      id="closing-section"
      className="relative pt-28 pb-20 px-6 sm:px-12 md:px-20 bg-burgundy-royal text-[#F7F0E5] overflow-hidden"
    >
      {/* Ambient Radial Deep Red/Burgundy Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-[#541523]/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Outer Border Lines */}
      <div className="absolute inset-6 sm:inset-10 md:inset-14 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Monogram Seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4"
        >
          <RoyalMonogramSeal size={88} initials={weddingConfig.coupleInitials} />
        </motion.div>

        {/* Heading: YOUR PRESENCE IS OUR GREATEST GIFT */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-4"
        >
          <h2 className="font-cinzel text-xl sm:text-3xl md:text-4xl tracking-[0.25em] sm:tracking-[0.3em] uppercase text-gold-gradient leading-relaxed">
            {t.presenceGift}
          </h2>
        </motion.div>

        {/* Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-serif-luxury italic text-xl sm:text-2xl text-[#E8D8B5]/90 font-light max-w-lg mb-8"
        >
          &ldquo;{t.closingQuote}&rdquo;
        </motion.p>

        {/* Closing Attribution: WITH LOVE & GRATITUDE */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="space-y-2 mb-8"
        >
          <span className="font-cinzel text-xs tracking-[0.35em] text-[#D4AF37] uppercase block">
            {t.withLove}
          </span>

          <h3 className="font-serif-luxury text-3xl sm:text-5xl font-light text-gold-gradient tracking-wide">
            {t.groomName}
          </h3>
          <div className="font-serif-luxury italic text-xl text-[#E8D8B5]/75">
            &amp;
          </div>
          <h3 className="font-serif-luxury text-3xl sm:text-5xl font-light text-gold-gradient tracking-wide">
            {t.brideName}
          </h3>
        </motion.div>

        {/* Event & Venue Sign-off */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="pt-6 border-t border-[#B8892E]/20 space-y-1 font-cinzel text-xs tracking-[0.3em] text-[#E8D8B5]/80 uppercase"
        >
          <p>{t.dateOrdinal}</p>
          <p className="text-[#D4AF37] font-semibold">{t.venueName}</p>
        </motion.div>

        {/* Final Peacock Reveal: Engraved Royal Invitation Artwork */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.65, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, delay: 0.6 }}
          className="mt-12 w-full max-w-md"
        >
          <RoyalPeacockEngraving opacity={0.6} />
        </motion.div>

        {/* Final Subtle Line */}
        <div className="mt-8 text-center text-[10px] font-sans-clean tracking-[0.25em] uppercase text-[#E8D8B5]/30">
          {t.groomName} &amp; {t.brideName} • {t.receptionTitle} 2026
        </div>
      </div>
    </footer>
  );
};

