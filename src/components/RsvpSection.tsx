import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LuxuryDivider, PeacockFeatherOrnament } from './Ornaments';
import { getGoogleCalendarUrl, downloadIcsFile, shareInvitation } from '../utils/calendar';
import { Calendar, Share2, Heart, Check, Download, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface RsvpSectionProps {
  onOpenRsvpModal: () => void;
  showToast: (msg: string) => void;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({ onOpenRsvpModal, showToast }) => {
  const [showCalendarMenu, setShowCalendarMenu] = useState(false);
  const { t, language } = useLanguage();

  const handleShare = () => {
    shareInvitation(() => {
      showToast(language === 'te' ? 'ఆహ్వాన లింక్ కాపీ చేయబడింది' : 'Invitation Link Copied');
    });
  };

  return (
    <section
      id="rsvp-section"
      className="relative h-screen h-[100dvh] snap-start flex flex-col items-center justify-center py-4 sm:py-8 md:py-10 px-4 sm:px-8 md:px-12 bg-burgundy-royal text-[#F7F0E5] overflow-x-hidden overflow-y-auto"
    >
      {/* Background Radial Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#541523]/40 rounded-full blur-[130px] pointer-events-none" />

      {/* Decorative Outer Border */}
      <div className="absolute inset-4 sm:inset-8 md:inset-12 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Peacock Feather Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-2"
        >
          <PeacockFeatherOrnament size={40} color="#B8892E" />
        </motion.div>

        {/* Small Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-1"
        >
          <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#D4AF37] uppercase">
            {t.kindlyRespond}
          </span>
        </motion.div>

        {/* Heading: WE WOULD LOVE TO HAVE YOU WITH US */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mb-2 sm:mb-3"
        >
          <h2 className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-light text-gold-gradient tracking-wide uppercase leading-tight">
            {t.rsvpHeading}
          </h2>
        </motion.div>

        {/* Gold Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Supporting Verse */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif-luxury italic text-base sm:text-xl text-[#E8D8B5]/90 font-light max-w-md mx-auto my-3 sm:my-4 leading-relaxed"
        >
          &ldquo;{t.rsvpVerse}&rdquo;
        </motion.p>

        {/* Primary RSVP Action Buttons (Sophisticated Dark theme with gold borders) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mb-6"
        >
          {/* Main RSVP Button */}
          <button
            id="rsvp-modal-trigger-btn"
            onClick={onOpenRsvpModal}
            className="btn-gold-luxury w-full sm:w-auto px-7 py-3 bg-transparent hover:bg-[#B8892E] hover:text-[#3B0D18] border border-[#B8892E] text-gold-gradient rounded-full font-cinzel text-[10px] sm:text-[11px] tracking-[0.25em] uppercase transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 shadow-lg"
          >
            <Heart className="w-3.5 h-3.5 text-current" />
            <span>{t.confirmRsvp}</span>
          </button>

          {/* Secondary CTA Button */}
          <button
            id="confirm-presence-btn"
            onClick={onOpenRsvpModal}
            className="btn-gold-luxury w-full sm:w-auto px-7 py-3 bg-transparent hover:bg-[#541523]/60 border border-[#B8892E]/60 hover:border-[#B8892E] text-[#E8D8B5] rounded-full font-cinzel text-[10px] sm:text-[11px] tracking-[0.25em] uppercase transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2 shadow-md"
          >
            <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.confirmPresence}</span>
          </button>
        </motion.div>

        {/* Calendar and Share Auxiliary Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-[#B8892E]/20 w-full max-w-lg"
        >
          {/* Add to Calendar Menu / Dropdown */}
          <div className="relative">
            <button
              id="calendar-toggle-btn"
              onClick={() => setShowCalendarMenu(!showCalendarMenu)}
              className="px-5 py-2.5 bg-[#20060D]/60 hover:bg-[#541523]/40 border border-[#B8892E]/40 hover:border-[#B8892E] text-[#E8D8B5]/90 font-cinzel text-[11px] tracking-[0.2em] uppercase flex items-center space-x-2 transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.addToCalendar}</span>
            </button>

            {showCalendarMenu && (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-56 bg-[#24080F] border border-[#B8892E] p-2 shadow-2xl z-30 flex flex-col space-y-1">
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowCalendarMenu(false)}
                  className="px-3 py-2 text-left text-[#E8D8B5]/90 hover:text-white hover:bg-[#541523] font-cinzel text-[10px] tracking-[0.15em] uppercase flex items-center justify-between transition-colors"
                >
                  <span>Google Calendar</span>
                  <ExternalLink className="w-3 h-3 text-[#D4AF37]" />
                </a>
                <button
                  onClick={() => {
                    setShowCalendarMenu(false);
                    downloadIcsFile();
                    showToast(language === 'te' ? 'క్యాలెండర్ ఫైల్ డౌన్‌లోడ్ చేయబడింది' : 'Calendar .ics File Downloaded');
                  }}
                  className="w-full px-3 py-2 text-left text-[#E8D8B5]/90 hover:text-white hover:bg-[#541523] font-cinzel text-[10px] tracking-[0.15em] uppercase flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Apple / Outlook (.ics)</span>
                  <Download className="w-3 h-3 text-[#D4AF37]" />
                </button>
              </div>
            )}
          </div>

          {/* Share Invitation Action */}
          <button
            id="share-invitation-btn"
            onClick={handleShare}
            className="px-5 py-2.5 bg-[#20060D]/60 hover:bg-[#541523]/40 border border-[#B8892E]/40 hover:border-[#B8892E] text-[#E8D8B5]/90 font-cinzel text-[11px] tracking-[0.2em] uppercase flex items-center space-x-2 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.shareInvitation}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

