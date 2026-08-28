import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingData';
import { LuxuryLocationPin, PeacockFeatherOrnament, LuxuryDivider } from './Ornaments';
import { Compass, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const VenueSection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section
      id="venue-section"
      className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-20 bg-[#340C15] text-[#F7F0E5] overflow-hidden border-t border-b border-[#B8892E]/15"
    >
      {/* Decorative Outer Inset Border */}
      <div className="absolute inset-6 sm:inset-10 md:inset-16 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Subtle Peacock Accent */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-3"
        >
          <PeacockFeatherOrnament size={44} color="#B8892E" />
        </motion.div>

        {/* Small Label: THE VENUE */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center space-x-2 mb-2"
        >
          <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="font-cinzel text-xs sm:text-sm tracking-[0.4em] text-[#B8892E] uppercase">
            {t.venueTitle}
          </span>
          <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
        </motion.div>

        {/* Large Heading: MAYOORA FARMS STAY */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mb-4"
        >
          <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-light text-gold-gradient tracking-wide">
            {t.venueName}
          </h2>
        </motion.div>

        {/* Gold Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Minimal Gold Location Pin Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="my-6"
        >
          <LuxuryLocationPin size={52} />
        </motion.div>

        {/* Complete Verified Address (Editorial Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="space-y-1.5 max-w-lg mx-auto text-[#E8D8B5]/90 font-serif-luxury text-xl sm:text-2xl md:text-2xl font-light leading-relaxed my-4"
        >
          {weddingConfig.venueAddressLines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </motion.div>

        {/* Action Button: VIEW LOCATION / GOOGLE MAPS with Gold Border pill theme styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            id="view-location-maps-btn"
            href={weddingConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-luxury px-8 py-3.5 bg-transparent border border-[#B8892E] text-gold-gradient hover:text-[#3B0D18] hover:bg-[#B8892E] font-cinzel text-[11px] tracking-[0.3em] uppercase flex items-center space-x-3 rounded-full transition-all duration-300 cursor-pointer shadow-lg"
          >
            <span>{t.findWay}</span>
            <span className="opacity-60">•</span>
            <span>{t.viewLocation}</span>
            <ExternalLink className="w-3.5 h-3.5 text-current" />
          </a>
        </motion.div>

        <span className="font-sans-clean text-[10px] tracking-[0.25em] uppercase text-[#E8D8B5]/50 mt-4">
          {language === 'te' ? 'గూగుల్ మ్యాప్స్‌లో నావిగేషన్ ప్రారంభించండి' : 'Opens in Google Maps for real-time turn-by-turn navigation'}
        </span>
      </div>
    </section>
  );
};

