import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { weddingConfig } from '../config/weddingData';
import { PeacockFeatherOrnament, RoyalMonogramSeal } from './Ornaments';
import { Sparkles, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface OpeningCurtainProps {
  onOpen: () => void;
  isOpen: boolean;
}

export const OpeningCurtain: React.FC<OpeningCurtainProps> = ({ onOpen, isOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const { t, language } = useLanguage();

  const handleOpenClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 1100);
  };

  const handleSkip = () => {
    onOpen();
  };

  if (isOpen) return null;

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          id="opening-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 sm:p-10 md:p-14 bg-burgundy-royal overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.25, 0.45, 0.25]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#541523]/50 rounded-full blur-[140px] pointer-events-none"
          />

          {/* Left & Right Sliding Curtain Panels on Exit */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '-100%', transition: { duration: 1.1, ease: [0.7, 0, 0.2, 1] } }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#20060D] via-[#2A0811] to-[#3B0D18] z-0 border-r border-[#B8892E]/20 pointer-events-none"
          />
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '100%', transition: { duration: 1.1, ease: [0.7, 0, 0.2, 1] } }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#20060D] via-[#2A0811] to-[#3B0D18] z-0 border-l border-[#B8892E]/20 pointer-events-none"
          />

          {/* Top Skip Button */}
          <div className="w-full flex justify-end items-center z-20">
            <button
              id="skip-intro-btn"
              onClick={handleSkip}
              className="text-[#E8D8B5]/60 hover:text-[#E8D8B5] font-sans-clean text-[11px] tracking-[0.25em] uppercase transition-colors px-3 py-1.5 border border-transparent hover:border-[#B8892E]/30 rounded-none cursor-pointer"
            >
              {t.skipBtn} ➔
            </button>
          </div>

          {/* Center Content Narrative Container */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-xl my-auto w-full px-4">
            {/* 1. Slow Peacock Ornament Draw */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 0.3 }}
              className="mb-4"
            >
              <PeacockFeatherOrnament size={46} color="#B8892E" />
            </motion.div>

            {/* 2. Top Label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="mb-3"
            >
              <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#D4AF37] uppercase">
                {t.curtainTitle}
              </span>
            </motion.div>

            {/* 3. Couple Names (Large Luxury Serif) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 1.2 }}
              className="space-y-1 mb-6"
            >
              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gold-gradient tracking-wide leading-tight">
                {t.groomName}
              </h1>
              <div className="font-serif-luxury italic text-xl sm:text-2xl text-[#E8D8B5]/80 font-normal">
                &amp;
              </div>
              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-gold-gradient tracking-wide leading-tight">
                {t.brideName}
              </h1>
            </motion.div>

            {/* 4. Fine Gold Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 1.8 }}
              className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#B8892E]/70 to-transparent mb-6"
            />

            {/* 5. Formal Invitation Lines */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 2.2 }}
              className="space-y-1 mb-6 text-[#E8D8B5]/90 font-sans-clean text-xs sm:text-[13px] tracking-[0.18em] uppercase leading-relaxed font-light"
            >
              <p>{t.invitationVerse1}</p>
              <p>{t.invitationVerse2}</p>
              <p className="text-[#D4AF37]">{t.invitationVerse3}</p>
            </motion.div>

            {/* 6. Date & Time Confirmation */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 2.8 }}
              className="space-y-1 font-cinzel text-xs sm:text-sm tracking-[0.25em] text-[#E8D8B5]/95 mb-8"
            >
              <p className="font-semibold text-gold-gradient">{t.dateOrdinal}</p>
              <p className="font-sans-clean text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#D4AF37]/90 font-light mt-1">
                {t.timeFormatted}
              </p>
            </motion.div>
          </div>

          {/* Bottom Action: Royal Seal & OPEN INVITATION button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 3.2 }}
            className="relative z-20 flex flex-col items-center justify-center pb-4"
          >
            <button
              id="open-invitation-btn"
              onClick={handleOpenClick}
              disabled={isOpening}
              className={`group relative flex flex-col items-center justify-center p-3 cursor-pointer focus:outline-none transition-all duration-700 ${
                isOpening ? 'scale-90 opacity-40' : 'hover:scale-105'
              }`}
            >
              {/* Royal Seal Emblem */}
              <div className="relative mb-3">
                <RoyalMonogramSeal
                  size={112}
                  initials={weddingConfig.coupleInitials}
                  interactive={true}
                  className="animate-gentle-float drop-shadow-[0_8px_24px_rgba(184,137,46,0.25)]"
                />
              </div>

              {/* Text Pill Button */}
              <div className="btn-gold-luxury px-8 py-3.5 bg-[#541523]/80 border border-[#B8892E] text-gold-gradient rounded-full font-cinzel text-xs sm:text-sm tracking-[0.3em] uppercase flex items-center space-x-3 shadow-lg group-hover:border-[#D4AF37] group-hover:bg-[#B8892E] group-hover:text-[#3B0D18] transition-all">
                <Sparkles className="w-3.5 h-3.5 text-current opacity-80" />
                <span>{t.openInvitationBtn}</span>
                <ChevronDown className="w-3.5 h-3.5 text-current opacity-80 transition-transform group-hover:translate-y-0.5" />
              </div>
            </button>

            <span className="font-sans-clean text-[10px] tracking-[0.25em] text-[#E8D8B5]/40 uppercase mt-2">
              {language === 'te' ? 'ఆహ్వానాన్ని చూడటానికి నొక్కండి' : 'Tap to unveil the celebration'}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

