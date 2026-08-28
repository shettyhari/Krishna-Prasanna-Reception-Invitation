import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Menu, X, Share2, Calendar, MapPin, Heart, Sparkles, Globe, Radio } from 'lucide-react';
import { startRoyalAmbientSound, stopRoyalAmbientSound } from '../utils/audioSynth';
import { shareInvitation } from '../utils/calendar';
import { useLanguage } from '../context/LanguageContext';

interface FloatingControlsProps {
  onOpenRsvp: () => void;
  onOpenCalendar: () => void;
  showToast: (msg: string) => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  onOpenRsvp,
  onOpenCalendar,
  showToast
}) => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const toggleMusic = () => {
    if (isPlayingMusic) {
      stopRoyalAmbientSound();
      setIsPlayingMusic(false);
      showToast(t.musicPaused);
    } else {
      startRoyalAmbientSound();
      setIsPlayingMusic(true);
      showToast(t.musicPlaying);
    }
  };

  const handleShare = () => {
    shareInvitation(() => {
      showToast(t.linkCopied);
    });
  };

  const handleLanguageToggle = () => {
    toggleLanguage();
    showToast(language === 'en' ? 'భాష తెలుగుకి మార్చబడింది (Telugu)' : 'Language switched to English');
  };

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Discreet Fixed Top-Right Floating Action Bar */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 flex items-center space-x-2 sm:space-x-2.5">
        {/* Language Toggle Button (EN | తె) */}
        <button
          id="lang-toggle-btn"
          onClick={handleLanguageToggle}
          aria-label="Toggle Language (English / Telugu)"
          className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full bg-[#20060D]/80 hover:bg-[#541523]/80 border border-[#B8892E]/50 hover:border-[#D4AF37] backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center space-x-1.5 shadow-md group"
          title={language === 'en' ? 'Switch to Telugu (తెలుగు)' : 'Switch to English'}
        >
          <Globe className="w-3.5 h-3.5 text-[#D4AF37] opacity-80 group-hover:opacity-100" />
          <div className="flex items-center text-[10px] sm:text-[11px] font-cinzel tracking-wider font-medium">
            <span className={language === 'en' ? 'text-[#F7F0E5] font-semibold' : 'text-[#E8D8B5]/50'}>
              EN
            </span>
            <span className="text-[#B8892E]/40 mx-0.5">/</span>
            <span className={language === 'te' ? 'text-[#D4AF37] font-semibold font-sans-clean' : 'text-[#E8D8B5]/50 font-sans-clean'}>
              తెలుగు
            </span>
          </div>
        </button>

        {/* Ambient Music Toggle with Equalizer Bars */}
        <button
          id="music-toggle-btn"
          onClick={toggleMusic}
          aria-label="Toggle Royal Music"
          className={`px-3 py-2 rounded-full border border-[#B8892E]/40 backdrop-blur-md transition-all duration-500 cursor-pointer flex items-center space-x-2 ${
            isPlayingMusic
              ? 'bg-[#541523]/90 text-[#D4AF37] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)]'
              : 'bg-[#20060D]/70 text-[#E8D8B5]/70 hover:text-[#E8D8B5] hover:border-[#B8892E]'
          }`}
          title={isPlayingMusic ? 'Mute Background Music' : 'Play Royal Ambient Sound'}
        >
          {isPlayingMusic ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              {/* Animated 3-Bar Audio Visualizer */}
              <div className="flex items-end space-x-0.5 h-3.5">
                <motion.div
                  animate={{ height: ['30%', '100%', '40%', '80%', '30%'] }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-0.5 bg-[#D4AF37] rounded-full"
                />
                <motion.div
                  animate={{ height: ['70%', '30%', '100%', '50%', '70%'] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                  className="w-0.5 bg-[#D4AF37] rounded-full"
                />
                <motion.div
                  animate={{ height: ['40%', '90%', '20%', '100%', '40%'] }}
                  transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="w-0.5 bg-[#D4AF37] rounded-full"
                />
              </div>
            </>
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-70" />
          )}
        </button>

        {/* Share Button */}
        <button
          id="share-btn-top"
          onClick={handleShare}
          aria-label="Share Invitation"
          className="p-2.5 rounded-full bg-[#20060D]/70 text-[#E8D8B5]/70 hover:text-[#E8D8B5] border border-[#B8892E]/40 hover:border-[#B8892E] backdrop-blur-md transition-all duration-300 cursor-pointer"
          title="Share Invitation"
        >
          <Share2 className="w-4 h-4" />
        </button>

        {/* Minimal Floating Menu Button */}
        <button
          id="floating-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Open Navigation Menu"
          className={`p-2.5 rounded-full border border-[#B8892E]/40 backdrop-blur-md transition-all duration-300 cursor-pointer ${
            isMenuOpen
              ? 'bg-[#541523] text-[#E8D8B5] border-[#D4AF37]'
              : 'bg-[#20060D]/70 text-[#E8D8B5]/80 hover:text-[#E8D8B5] hover:border-[#B8892E]'
          }`}
        >
          {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Subtle Drawer / Modal for Minimal Floating Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-18 right-4 sm:right-6 z-40 w-64 bg-[#2A0811]/95 backdrop-blur-xl border border-[#B8892E]/40 p-6 shadow-2xl"
          >
            {/* Top decorative accent */}
            <div className="flex items-center justify-between border-b border-[#B8892E]/20 pb-3 mb-4">
              <span className="font-cinzel text-xs tracking-[0.25em] text-gold-gradient uppercase">
                {t.celebrationGuide}
              </span>
              <Sparkles className="w-3 h-3 text-[#B8892E]/70" />
            </div>

            {/* Menu Links */}
            <nav className="flex flex-col space-y-3.5 text-left font-cinzel text-xs tracking-[0.2em] uppercase">
              <button
                onClick={() => scrollTo('hero-section')}
                className="text-[#E8D8B5]/80 hover:text-[#D4AF37] flex items-center space-x-2.5 transition-colors py-1 cursor-pointer"
              >
                <span className="text-[9px] text-[#B8892E]">✦</span>
                <span>{t.navInvitation}</span>
              </button>

              <button
                onClick={() => scrollTo('celebration-section')}
                className="text-[#E8D8B5]/80 hover:text-[#D4AF37] flex items-center space-x-2.5 transition-colors py-1 cursor-pointer"
              >
                <span className="text-[9px] text-[#B8892E]">✦</span>
                <span>{t.navReception}</span>
              </button>

              <button
                onClick={() => scrollTo('live-stream-section')}
                className="text-[#E8D8B5]/80 hover:text-[#D4AF37] flex items-center space-x-2.5 transition-colors py-1 cursor-pointer"
              >
                <Radio className="w-3 h-3 text-red-400" />
                <span>{t.navLiveStream}</span>
              </button>

              <button
                onClick={() => scrollTo('venue-section')}
                className="text-[#E8D8B5]/80 hover:text-[#D4AF37] flex items-center space-x-2.5 transition-colors py-1 cursor-pointer"
              >
                <MapPin className="w-3 h-3 text-[#B8892E]" />
                <span>{t.navVenue}</span>
              </button>

              <button
                onClick={() => scrollTo('qr-section')}
                className="text-[#E8D8B5]/80 hover:text-[#D4AF37] flex items-center space-x-2.5 transition-colors py-1 cursor-pointer"
              >
                <span className="text-[9px] text-[#B8892E]">✦</span>
                <span>{t.navQr}</span>
              </button>

              <button
                onClick={() => scrollTo('story-section')}
                className="text-[#E8D8B5]/80 hover:text-[#D4AF37] flex items-center space-x-2.5 transition-colors py-1 cursor-pointer"
              >
                <Heart className="w-3 h-3 text-[#B8892E]" />
                <span>{t.navStory}</span>
              </button>

              <button
                onClick={() => scrollTo('countdown-section')}
                className="text-[#E8D8B5]/80 hover:text-[#D4AF37] flex items-center space-x-2.5 transition-colors py-1 cursor-pointer"
              >
                <span className="text-[9px] text-[#B8892E]">✦</span>
                <span>{t.navCountdown}</span>
              </button>

              {/* Language Switch Row inside Drawer */}
              <div className="pt-2 border-t border-[#B8892E]/20 flex items-center justify-between py-2 text-[11px]">
                <span className="text-[#E8D8B5]/70 flex items-center gap-1.5">
                  <Globe className="w-3 h-3 text-[#B8892E]" />
                  Language
                </span>
                <button
                  onClick={handleLanguageToggle}
                  className="px-3 py-1 rounded-full bg-[#541523]/80 border border-[#B8892E]/40 text-[#D4AF37] text-[10px] tracking-wider uppercase cursor-pointer hover:border-[#D4AF37]"
                >
                  {language === 'en' ? 'తెలుగు (Telugu)' : 'English (EN)'}
                </button>
              </div>

              <div className="pt-2 border-t border-[#B8892E]/20 flex flex-col space-y-2">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenRsvp();
                  }}
                  className="btn-gold-luxury w-full py-2.5 bg-[#541523] border border-[#B8892E]/60 text-gold-gradient text-[11px] tracking-[0.25em] uppercase text-center mt-1 cursor-pointer hover:border-[#D4AF37]"
                >
                  {t.navRsvp}
                </button>

                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenCalendar();
                  }}
                  className="w-full py-2 text-[#E8D8B5]/80 hover:text-[#E8D8B5] text-[10px] tracking-[0.2em] uppercase flex items-center justify-center space-x-2 border border-transparent hover:border-[#B8892E]/30 cursor-pointer"
                >
                  <Calendar className="w-3 h-3 text-[#B8892E]" />
                  <span>{t.navCalendar}</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

