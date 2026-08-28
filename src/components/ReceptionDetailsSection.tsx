import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingData';
import { LuxuryDivider, RoyalMonogramSeal } from './Ornaments';
import { Sparkles, Calendar, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ReceptionDetailsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="celebration-section"
      className="relative min-h-screen min-h-[100dvh] snap-start flex flex-col items-center justify-center py-10 sm:py-16 px-4 sm:px-8 md:px-16 bg-burgundy-royal text-[#F7F0E5] overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#541523]/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Outer Border */}
      <div className="absolute inset-6 sm:inset-10 md:inset-16 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Monogram Seal or Motif Accent with interactive rotation and breathing */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.08 }}
          className="mb-4 cursor-pointer relative"
        >
          {/* Subtle Golden Pulsing Halo */}
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.45, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-[#B8892E]/20 blur-md pointer-events-none"
          />
          <RoyalMonogramSeal size={88} initials={weddingConfig.coupleInitials} interactive={true} />
        </motion.div>

        {/* Small Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center space-x-2 mb-3"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] opacity-80" />
          <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#D4AF37] uppercase">
            {t.curtainSub}
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] opacity-80" />
        </motion.div>

        {/* Large Heading: RECEPTION */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mb-6"
        >
          <h2 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-light text-gold-gradient tracking-[0.15em] uppercase">
            {t.receptionTitle}
          </h2>
        </motion.div>

        {/* Refined Gold Divider */}
        <LuxuryDivider width="max-w-md" />

        {/* Date & Timing Display (No Box/Card container - purely editorial layout) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="my-10 space-y-6 max-w-2xl w-full"
        >
          {/* Day & Date */}
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-2 text-[#D4AF37]/90 font-cinzel text-xs tracking-[0.3em] uppercase mb-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.dateLabel}</span>
            </div>
            <p className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-light text-gold-gradient tracking-wide">
              {t.dateOrdinal}
            </p>
          </div>

          {/* Golden Subtle Separator */}
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#B8892E]/60 to-transparent mx-auto" />

          {/* Time (From 6:00 PM onwards ONLY) */}
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-2 text-[#D4AF37]/90 font-cinzel text-xs tracking-[0.3em] uppercase mb-2">
              <Clock className="w-3.5 h-3.5" />
              <span>{t.timingLabel}</span>
            </div>
            <p className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-light text-[#F7F0E5] tracking-wide">
              {t.timeFormatted}
            </p>
          </div>
        </motion.div>

        {/* Supporting Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-sans-clean text-xs tracking-[0.2em] uppercase text-[#E8D8B5]/60 font-light max-w-md mt-4"
        >
          {t.receptionSubtitle}
        </motion.p>
      </div>
    </section>
  );
};

