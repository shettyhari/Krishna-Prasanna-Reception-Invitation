import React from 'react';
import { motion } from 'motion/react';
import { PeacockFeatherOrnament } from './Ornaments';
import { useLanguage } from '../context/LanguageContext';

export const CinematicPhotoSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="cinematic-moment-section"
      className="relative h-screen h-[100dvh] snap-start flex flex-col items-center justify-center py-6 sm:py-10 md:py-12 px-4 sm:px-8 md:px-12 bg-black overflow-x-hidden overflow-y-auto"
    >
      {/* Background Image / Ambient Cinematic Layer with Slow Zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 3, ease: 'easeOut' }}
          className="w-full h-full bg-gradient-to-t from-[#20060D] via-[#3B0D18]/80 to-[#100306] relative"
        >
          {/* Subtle Royal Damask / Filigree Texture Background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
          
          {/* Architectural Indian Palace Arch Silhouettes */}
          <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
            <svg viewBox="0 0 1000 600" className="w-full h-full object-cover">
              <path
                d="M100 600 L 100 300 C 100 120, 350 40, 500 40 C 650 40, 900 120, 900 300 L 900 600"
                stroke="#B8892E"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M200 600 L 200 350 C 200 200, 380 120, 500 120 C 620 120, 800 200, 800 350 L 800 600"
                stroke="#B8892E"
                strokeWidth="1"
                fill="none"
                strokeDasharray="4 6"
              />
            </svg>
          </div>
        </motion.div>
        
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3B0D18]/70 via-black/50 to-[#3B0D18]/80" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center px-4">
        {/* Subtle Peacock Line Accent */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-4"
        >
          <PeacockFeatherOrnament size={46} color="#D4AF37" />
        </motion.div>

        {/* Cinematic Poetry Overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gold-gradient tracking-[0.25em] sm:tracking-[0.35em] uppercase leading-tight">
            {t.moment1}
          </h2>
          <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gold-gradient tracking-[0.25em] sm:tracking-[0.35em] uppercase leading-tight">
            {t.moment2}
          </h2>
          <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gold-gradient tracking-[0.25em] sm:tracking-[0.35em] uppercase leading-tight">
            {t.moment3}
          </h2>
        </motion.div>

        {/* Small Caption */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-8 flex items-center space-x-3 text-[#E8D8B5]/80 font-serif-luxury text-lg sm:text-xl tracking-wide italic"
        >
          <span>{t.groomName}</span>
          <span className="text-[#B8892E] font-normal">&amp;</span>
          <span>{t.brideName}</span>
        </motion.div>
      </div>
    </section>
  );
};

