import React from 'react';
import { motion } from 'motion/react';
import { LuxuryDivider } from './Ornaments';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const CoupleStorySection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="story-section"
      className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-20 bg-[#340C15] text-[#F7F0E5] overflow-hidden border-t border-b border-[#B8892E]/15"
    >
      {/* Delicate Outer Inset Line */}
      <div className="absolute inset-6 sm:inset-10 md:inset-16 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Heart / Union Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4"
        >
          <div className="w-10 h-10 rounded-full border border-[#B8892E]/40 flex items-center justify-center text-[#B8892E]">
            <Heart className="w-4 h-4 text-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Heading: TWO HEARTS. ONE BEAUTIFUL JOURNEY. */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4"
        >
          <h2 className="font-cinzel text-lg sm:text-2xl md:text-3xl tracking-[0.3em] uppercase text-gold-gradient">
            {t.storyTitle}
          </h2>
        </motion.div>

        {/* Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Narrative Text */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="my-8 max-w-2xl space-y-4"
        >
          <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#E8D8B5]/90 font-light leading-relaxed italic">
            &ldquo;{t.storyQuote}&rdquo;
          </p>
        </motion.div>

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 font-cinzel text-sm sm:text-base tracking-[0.3em] uppercase text-[#B8892E] pt-4 border-t border-[#B8892E]/20 max-w-lg w-full"
        >
          <span>{t.groomName}</span>
          <span className="text-xs text-[#D4AF37]/70">✕</span>
          <span>{t.brideName}</span>
        </motion.div>
      </div>
    </section>
  );
};

