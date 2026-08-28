import React, { useState } from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingData';
import { useLanguage } from '../context/LanguageContext';
import { PeacockFeatherOrnament, CornerOrnament } from './Ornaments';
import {
  Tv,
  Play,
  Share2,
  Calendar,
  ExternalLink,
  Radio,
  Sparkles,
  Users,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { downloadIcsFile } from '../utils/calendar';

interface LiveStreamSectionProps {
  showToast: (msg: string) => void;
}

export const LiveStreamSection: React.FC<LiveStreamSectionProps> = ({ showToast }) => {
  const { t, language } = useLanguage();
  const [isCopied, setIsCopied] = useState(false);

  const streamUrl = weddingConfig.liveStreamConfig?.streamUrl || 'https://www.youtube.com';
  const videoId = weddingConfig.liveStreamConfig?.youtubeVideoId;

  const handleCopyStreamLink = () => {
    navigator.clipboard.writeText(streamUrl);
    setIsCopied(true);
    showToast(language === 'te' ? 'లైవ్ స్ట్రీమ్ లింక్ కాపీ చేయబడింది' : 'Live Stream Link Copied');
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleCalendarReminder = () => {
    downloadIcsFile();
    showToast(language === 'te' ? 'క్యాలెండర్ రిమైండర్ సేవ్ చేయబడింది' : 'Stream Reminder Added to Calendar');
  };

  return (
    <section
      id="live-stream-section"
      className="relative h-screen h-[100dvh] snap-start py-3 sm:py-5 md:py-6 px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-x-hidden overflow-y-auto"
    >
      {/* Background Ambience Layer */}
      <div className="absolute inset-0 bg-radial-vignette opacity-85 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#541523]/40 via-transparent to-transparent pointer-events-none" />

      {/* Decorative Top Peacock Feather */}
      <div className="relative z-10 mb-2 opacity-90">
        <PeacockFeatherOrnament size={40} />
      </div>

      {/* Section Header */}
      <div className="relative z-10 max-w-3xl mx-auto mb-2 sm:mb-3">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center space-x-2.5 mb-2"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#541523]/70 border border-[#B8892E]/50 text-[#D4AF37] text-[10px] sm:text-[11px] font-cinzel tracking-[0.3em] uppercase">
            <Radio className="w-3 h-3 text-red-400 animate-pulse" />
            {t.liveStreamTag}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl text-gold-gradient font-light uppercase tracking-wide leading-tight mb-2"
        >
          {t.liveStreamTitle}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif-luxury italic text-base sm:text-xl text-[#E8D8B5]/90 font-light max-w-xl mx-auto leading-relaxed"
        >
          &ldquo;{t.liveStreamSub}&rdquo;
        </motion.p>
      </div>

      {/* Royal Live Video Broadcast Player Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 25 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 w-full max-w-3xl mx-auto bg-[#24060E]/90 border-2 border-[#B8892E]/60 p-2.5 sm:p-3.5 shadow-2xl backdrop-blur-md"
      >
        {/* Luxury Gold Corner Ornaments */}
        <CornerOrnament position="top-left" size={28} />
        <CornerOrnament position="top-right" size={28} />
        <CornerOrnament position="bottom-left" size={28} />
        <CornerOrnament position="bottom-right" size={28} />

        {/* Video Player Display Container */}
        <div className="relative aspect-video w-full rounded-sm overflow-hidden bg-[#120207] border border-[#B8892E]/40 group shadow-inner">
          {videoId ? (
            /* Real Embedded YouTube Live Player */
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
              title={`${t.groomName} & ${t.brideName} — Wedding Reception Live Stream`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <>
              {/* Subtle Ambient Video / Background Image Poster */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(84,21,35,0.7)_0%,_rgba(18,2,7,0.95)_100%)] flex items-center justify-center">
                {/* Background Texture & Royal Watermark */}
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="absolute font-cinzel text-5xl sm:text-8xl text-[#B8892E]/10 tracking-[0.3em] uppercase select-none pointer-events-none">
                  H &amp; G
                </div>
              </div>

              {/* Center Play Overlay / Broadcast Banner */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                <motion.a
                  href={streamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative mb-4 group/play cursor-pointer inline-flex items-center justify-center"
                  aria-label="Watch Live Broadcast"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#541523]/90 group-hover/play:bg-[#B8892E] border-2 border-[#D4AF37] flex items-center justify-center text-white group-hover/play:text-[#3B0D18] shadow-2xl transition-all duration-300">
                    <Play className="w-7 h-7 sm:w-9 sm:h-9 ml-1 fill-current" />
                  </div>
                  {/* Subtle Pulsing Rings */}
                  <div className="absolute -inset-2 rounded-full border border-[#D4AF37]/40 animate-ping pointer-events-none" />
                </motion.a>

                <h3 className="font-cinzel text-lg sm:text-2xl text-gold-gradient tracking-[0.2em] uppercase font-medium">
                  {t.groomName} &amp; {t.brideName}
                </h3>
                <p className="font-sans-clean text-xs sm:text-sm text-[#E8D8B5]/90 tracking-widest uppercase mt-1">
                  {t.receptionTitle} • {weddingConfig.dateFull}
                </p>
                <p className="font-serif-luxury italic text-xs sm:text-sm text-[#D4AF37]/90 max-w-md mt-2">
                  {t.streamPlayerPlaceholder}
                </p>
              </div>

              {/* Bottom Broadcast Status Bar */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between text-[11px] sm:text-xs font-cinzel tracking-wider text-[#E8D8B5]/80 bg-black/70 backdrop-blur-md px-3.5 py-2 border border-[#B8892E]/30 rounded-sm z-20">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[#D4AF37] font-semibold">{t.timingLabel}:</span>
                  <span>{t.timeFormatted}</span>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-[#E8D8B5]/70">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="hidden sm:inline">Mayoora Farms Stay</span>
                </div>
              </div>
            </>
          )}

          {/* Top Live Corner Badges (unobtrusive, pointer-events pass through to the player) */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center space-x-2 z-20 pointer-events-none">
            <span className="flex items-center space-x-1.5 px-3 py-1 bg-red-600/90 text-white rounded-full text-[10px] sm:text-xs font-cinzel tracking-widest uppercase font-semibold shadow-md animate-pulse">
              <span className="w-2 h-2 rounded-full bg-white animate-ping inline-block" />
              <span>LIVE</span>
            </span>
            <span className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-1 bg-black/60 backdrop-blur-md text-[#E8D8B5] text-[10px] font-sans-clean rounded-full border border-[#B8892E]/30">
              <Users className="w-3 h-3 text-[#D4AF37]" />
              <span>HD 1080p</span>
            </span>
          </div>
        </div>

        {videoId && (
          <div className="mt-2 flex items-center justify-center gap-2 text-[11px] sm:text-xs font-cinzel tracking-wider text-[#E8D8B5]/80">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold">{t.timingLabel}:</span>
            <span>{t.timeFormatted}</span>
            <span className="opacity-40">•</span>
            <span>Mayoora Farms Stay</span>
          </div>
        )}

        {/* Live Stream Action Buttons */}
        <div className="mt-2 sm:mt-3 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
          {/* Watch on YouTube / External Stream */}
          <a
            href={streamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-luxury w-full sm:w-auto px-5 py-2.5 bg-[#541523] hover:bg-[#B8892E] hover:text-[#3B0D18] border border-[#B8892E] text-gold-gradient rounded-full font-cinzel text-[10px] sm:text-[11px] tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg cursor-pointer"
          >
            <Tv className="w-3.5 h-3.5 text-current" />
            <span>{t.watchOnYouTube}</span>
            <ExternalLink className="w-3 h-3 text-current opacity-80" />
          </a>

          {/* Copy Stream Link */}
          <button
            onClick={handleCopyStreamLink}
            className="w-full sm:w-auto px-4 py-2.5 bg-[#20060D]/80 hover:bg-[#541523]/60 border border-[#B8892E]/50 hover:border-[#B8892E] text-[#E8D8B5] rounded-full font-cinzel text-[10px] sm:text-[11px] tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            {isCopied ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">
                  {language === 'te' ? 'లింక్ కాపీ అయింది' : 'Link Copied'}
                </span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.copyLiveLink}</span>
              </>
            )}
          </button>

          {/* Add Stream Reminder to Calendar */}
          <button
            onClick={handleCalendarReminder}
            className="w-full sm:w-auto px-4 py-2.5 bg-[#20060D]/80 hover:bg-[#541523]/60 border border-[#B8892E]/50 hover:border-[#B8892E] text-[#E8D8B5] rounded-full font-cinzel text-[10px] sm:text-[11px] tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.streamReminder}</span>
          </button>
        </div>

        {/* Highlight Metadata Badges (3-column layout) */}
        <div className="mt-2.5 pt-2.5 border-t border-[#B8892E]/25 grid grid-cols-3 gap-2 sm:gap-3 text-center font-cinzel text-[9px] sm:text-[10px] tracking-wider text-[#E8D8B5]/80">
          <div className="flex flex-col items-center justify-center p-2 rounded bg-[#18040A]/60 border border-[#B8892E]/20">
            <Radio className="w-3.5 h-3.5 text-[#D4AF37] mb-1" />
            <span className="text-[#D4AF37] font-semibold uppercase">{t.streamQuality}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded bg-[#18040A]/60 border border-[#B8892E]/20">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37] mb-1" />
            <span className="text-[#D4AF37] font-semibold uppercase">{t.liveTimingText}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-2 rounded bg-[#18040A]/60 border border-[#B8892E]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] mb-1" />
            <span className="text-[#D4AF37] font-semibold uppercase">{t.streamBlessings}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
