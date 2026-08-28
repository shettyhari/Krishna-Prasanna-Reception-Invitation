import React from 'react';
import { motion } from 'motion/react';
import { PeacockFeatherOrnament, LuxuryDivider } from './Ornaments';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="hero-section"
      className="relative h-screen h-[100dvh] snap-start flex flex-col items-center justify-center py-4 sm:py-6 md:py-8 px-4 sm:px-8 md:px-12 bg-burgundy-royal overflow-x-hidden overflow-y-auto"
    >
      {/* Subtle Ambient Radial Glow with breathing pulse */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.5, 0.35]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#541523]/40 rounded-full blur-[140px] pointer-events-none"
      />

      {/* Slowly Rotating Golden Filigree Mandala in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.07]">
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          width="680"
          height="680"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="190" stroke="#B8892E" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="200" cy="200" r="150" stroke="#B8892E" strokeWidth="1" />
          <circle cx="200" cy="200" r="100" stroke="#B8892E" strokeWidth="0.8" strokeDasharray="2 6" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              <path
                d="M200 50 C 190 100, 210 100, 200 150 C 190 100, 210 100, 200 50"
                stroke="#B8892E"
                strokeWidth="0.75"
                fill="none"
              />
              <circle cx="200" cy="40" r="3" fill="#B8892E" />
            </g>
          ))}
        </motion.svg>
      </div>

      {/* Decorative Outer Border Lines (Royalty invitation style) */}
      <div className="absolute inset-4 sm:inset-8 md:inset-12 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center">
        {/* Top Editorial Eyebrow with floating sparkle */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex items-center space-x-3 mb-3 sm:mb-4"
        >
          <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#B8892E]" />
          <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#D4AF37] uppercase flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#D4AF37] animate-pulse" />
            {t.beginningForever}
          </span>
          <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#B8892E]" />
        </motion.div>

        {/* Peacock Subtle Emblem with gentle float */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          animate={{
            y: [-3, 3, -3]
          }}
          style={{
            animation: 'slowFloat 5s ease-in-out infinite'
          }}
          className="mb-2 sm:mb-3"
        >
          <PeacockFeatherOrnament size={46} color="#B8892E" />
        </motion.div>

        {/* Main Couple Names with staggered smooth entrance */}
        <div className="space-y-0.5 sm:space-y-1 mb-2 sm:mb-3 w-full">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gold-gradient tracking-wide leading-tight"
          >
            {t.groomName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.45 }}
            className="flex items-center justify-center my-0.5"
          >
            <span className="font-serif-luxury italic text-xl sm:text-2xl md:text-3xl text-[#E8D8B5]/85 font-normal px-3">
              &amp;
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gold-gradient tracking-wide leading-tight"
          >
            {t.brideName}
          </motion.h1>
        </div>

        {/* Sub-Heading / Event Title */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mb-3 sm:mb-4"
        >
          <span className="font-cinzel text-xs sm:text-sm md:text-base tracking-[0.35em] uppercase text-[#E8D8B5]/90">
            {t.subEventTitle}
          </span>
        </motion.div>

        {/* Luxury Gold Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Editorial Frame / Couple Portrait Artwork Framing with subtle breathing sheen */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, delay: 0.8 }}
          whileHover={{ scale: 1.015 }}
          className="relative mt-2 sm:mt-3 mb-3 sm:mb-4 w-full max-w-xl transition-transform duration-500"
        >
          {/* Outer Gold Ornamental Frame */}
          <div className="relative p-2.5 sm:p-3.5 bg-[#24080F]/90 border border-[#B8892E]/40 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            {/* 4 Delicate Corner Accents */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#D4AF37]" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#D4AF37]" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#D4AF37]" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#D4AF37]" />

            {/* Cinematic Portrait Canvas */}
            <div className="relative aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden bg-gradient-to-b from-[#541523]/40 via-[#3B0D18]/80 to-[#20060D] flex items-center justify-center group">
              {/* Refined Indian Architectural Arch & Paisley Backdrop Artwork */}
              <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#B8892E_1px,transparent_1px)] [background-size:20px_20px]" />
              
              {/* Shimmer line passing through card */}
              <motion.div
                animate={{
                  x: ['-100%', '200%']
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: 'easeInOut'
                }}
                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent skew-x-12 pointer-events-none"
              />

              {/* Elegant Royal Arch Outline */}
              <svg
                viewBox="0 0 400 240"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              >
                <path
                  d="M40 240 L 40 100 C 40 40, 140 10, 200 10 C 260 10, 360 40, 360 100 L 360 240"
                  stroke="#B8892E"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M70 240 L 70 120 C 70 70, 150 40, 200 40 C 250 40, 330 70, 330 120 L 330 240"
                  stroke="#B8892E"
                  strokeWidth="0.8"
                />
              </svg>

              {/* Editorial Text Overlay inside Portrait Frame */}
              <div className="relative z-10 text-center px-4 py-4 sm:py-6">
                <span className="font-cinzel text-[11px] sm:text-xs tracking-[0.3em] text-[#D4AF37]/90 uppercase block mb-1">
                  {t.subEventTitle}
                </span>
                <p className="font-serif-luxury italic text-xl sm:text-2xl md:text-3xl text-[#F7F0E5] font-light">
                  {t.portraitCaption}
                </p>
                <div className="mt-2.5 flex items-center justify-center space-x-2 text-[#E8D8B5]/70 text-[11px] sm:text-xs font-sans-clean tracking-[0.2em] uppercase">
                  <span>30.08.2026</span>
                  <span>•</span>
                  <span>{t.venueName}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Essential Key Highlights Row with hover lifts */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          className="grid grid-cols-3 gap-2 sm:gap-6 max-w-2xl w-full pt-2 sm:pt-3 border-t border-[#B8892E]/20"
        >
          {/* Date */}
          <motion.div
            whileHover={{ y: -2 }}
            className="flex flex-col items-center p-2 rounded-lg hover:bg-[#541523]/30 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] mb-1 sm:mb-2" />
            <span className="font-cinzel text-[9px] sm:text-[11px] tracking-[0.2em] text-[#E8D8B5]/70 uppercase mb-0.5">
              {t.dateLabel}
            </span>
            <span className="font-serif-luxury text-sm sm:text-base md:text-lg text-[#F7F0E5] font-medium text-center">
              {t.dateOrdinal}
            </span>
          </motion.div>

          {/* Time (Exact: From 6:00 PM onwards) */}
          <motion.div
            whileHover={{ y: -2 }}
            className="flex flex-col items-center p-2 rounded-lg hover:bg-[#541523]/30 transition-colors"
          >
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] mb-1 sm:mb-2" />
            <span className="font-cinzel text-[9px] sm:text-[11px] tracking-[0.2em] text-[#E8D8B5]/70 uppercase mb-0.5">
              {t.timingLabel}
            </span>
            <span className="font-serif-luxury text-sm sm:text-base md:text-lg text-[#F7F0E5] font-medium text-center">
              {t.timeFormatted}
            </span>
          </motion.div>

          {/* Venue */}
          <motion.div
            whileHover={{ y: -2 }}
            className="flex flex-col items-center p-2 rounded-lg hover:bg-[#541523]/30 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] mb-1 sm:mb-2" />
            <span className="font-cinzel text-[9px] sm:text-[11px] tracking-[0.2em] text-[#E8D8B5]/70 uppercase mb-0.5">
              {t.locationLabel}
            </span>
            <span className="font-serif-luxury text-sm sm:text-base md:text-lg text-[#F7F0E5] font-medium text-center">
              {t.venueName}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};


