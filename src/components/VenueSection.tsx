import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingData';
import { LuxuryLocationPin, PeacockFeatherOrnament, LuxuryDivider } from './Ornaments';
import { Compass, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { StylizedVenueMap } from './StylizedVenueMap';
import { AmbientGlow } from './AmbientGlow';

export const VenueSection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section
      id="venue-section"
      className="relative h-screen h-[100dvh] snap-start flex flex-col items-center justify-center py-4 sm:py-6 md:py-8 px-4 sm:px-8 md:px-12 bg-[#340C15] text-[#F7F0E5] overflow-x-hidden overflow-y-auto border-t border-b border-[#B8892E]/15"
    >
      {/* Background Radial Glow with breathing animation */}
      <AmbientGlow size={560} />

      {/* Decorative Outer Inset Border */}
      <div className="absolute inset-4 sm:inset-8 md:inset-12 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center w-full">
        {/* Subtle Peacock Accent */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-2"
        >
          <PeacockFeatherOrnament size={38} color="#B8892E" />
        </motion.div>

        {/* Small Label: THE VENUE */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center space-x-2 mb-1"
        >
          <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#B8892E] uppercase">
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
          className="mb-2"
        >
          <h2 className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-light text-gold-gradient tracking-wide">
            {t.venueName}
          </h2>
        </motion.div>

        {/* Gold Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Complete Verified Address (Editorial Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="space-y-0.5 max-w-md mx-auto text-[#E8D8B5]/90 font-serif-luxury text-base sm:text-lg md:text-xl font-light leading-relaxed my-1.5"
        >
          {weddingConfig.venueAddressLines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </motion.div>

        {/* Stylized Interactive Gold-Toned Venue Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full"
        >
          <StylizedVenueMap />
        </motion.div>

        {/* Action Button: VIEW LOCATION / GOOGLE MAPS with Gold Border pill theme styling */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-3 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            id="view-location-maps-btn"
            href={weddingConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-luxury px-6 py-2.5 sm:px-8 sm:py-3 bg-transparent border border-[#B8892E] text-gold-gradient hover:text-[#3B0D18] hover:bg-[#B8892E] font-cinzel text-[10px] sm:text-[11px] tracking-[0.25em] uppercase flex items-center space-x-2.5 rounded-full transition-all duration-300 cursor-pointer shadow-lg"
          >
            <span>{t.findWay}</span>
            <span className="opacity-60">•</span>
            <span>{t.viewLocation}</span>
            <ExternalLink className="w-3 h-3 text-current" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

