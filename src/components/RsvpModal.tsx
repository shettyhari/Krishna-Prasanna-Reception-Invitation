import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RsvpSubmission } from '../types';
import { X, Check, Sparkles, User, Users, MessageSquare } from 'lucide-react';
import { CornerOrnament } from './Ornaments';
import { useLanguage } from '../context/LanguageContext';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted: () => void;
}

export const RsvpModal: React.FC<RsvpModalProps> = ({ isOpen, onClose, onSubmitted }) => {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'regret'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const submission: RsvpSubmission = {
      guestName: guestName.trim(),
      attending,
      guestCount,
      message: message.trim(),
      submittedAt: new Date().toISOString()
    };

    // Save locally for persistence
    try {
      const existing = JSON.parse(localStorage.getItem('wedding_rsvps') || '[]');
      existing.push(submission);
      localStorage.setItem('wedding_rsvps', JSON.stringify(existing));
    } catch {
      // ignore
    }

    setIsSuccess(true);
    setTimeout(() => {
      onSubmitted();
      setIsSuccess(false);
      onClose();
    }, 2200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-[#24080F] border border-[#B8892E]/60 p-6 sm:p-10 shadow-2xl text-[#F7F0E5]"
        >
          {/* 4 Corner Ornaments */}
          <CornerOrnament position="top-left" className="absolute top-2 left-2" size={28} color="#D4AF37" />
          <CornerOrnament position="top-right" className="absolute top-2 right-2" size={28} color="#D4AF37" />
          <CornerOrnament position="bottom-left" className="absolute bottom-2 left-2" size={28} color="#D4AF37" />
          <CornerOrnament position="bottom-right" className="absolute bottom-2 right-2" size={28} color="#D4AF37" />

          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close RSVP Dialog"
            className="absolute top-4 right-4 text-[#E8D8B5]/60 hover:text-[#E8D8B5] transition-colors p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {isSuccess ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-12 text-center flex flex-col items-center relative overflow-hidden"
            >
              {/* Confetti particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x: (Math.random() - 0.5) * 220,
                    y: (Math.random() - 0.5) * 200 - 30,
                    scale: [0, 1.2, 0.6],
                    opacity: [1, 1, 0]
                  }}
                  transition={{ duration: 1.6, ease: 'easeOut', delay: i * 0.04 }}
                  className="absolute w-2 h-2 rounded-full bg-[#D4AF37] pointer-events-none"
                  style={{
                    backgroundColor: i % 2 === 0 ? '#D4AF37' : '#F5E4BA'
                  }}
                />
              ))}

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="w-16 h-16 rounded-full border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-4 bg-[#541523]/60 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              >
                <Check className="w-8 h-8" />
              </motion.div>
              <h3 className="font-cinzel text-xl sm:text-2xl text-gold-gradient tracking-wide uppercase mb-2">
                {t.thankYouHeader}, {guestName}
              </h3>
              <p className="font-serif-luxury italic text-lg text-[#E8D8B5]/90 max-w-sm">
                {t.thankYouMsg}
              </p>
            </motion.div>
          ) : (
            <div>
              {/* Header */}
              <div className="text-center mb-6">
                <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.35em] text-[#D4AF37] uppercase block mb-1">
                  {t.curtainTitle}
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-gold-gradient font-light">
                  {t.modalTitle}
                </h3>
                <p className="font-sans-clean text-[11px] tracking-[0.15em] text-[#E8D8B5]/70 uppercase mt-1">
                  {t.dateOrdinal} • {t.venueName}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Guest Name */}
                <div>
                  <label className="block font-cinzel text-[11px] tracking-[0.2em] uppercase text-[#E8D8B5]/90 mb-1.5 flex items-center space-x-1.5">
                    <User className="w-3 h-3 text-[#D4AF37]" />
                    <span>{t.fullNameLabel}</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={t.fullNamePlaceholder}
                    className="w-full bg-[#18040A] border border-[#B8892E]/40 px-4 py-2.5 text-[#F7F0E5] font-sans-clean text-sm placeholder-[#E8D8B5]/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                {/* Attendance Radio Buttons */}
                <div>
                  <label className="block font-cinzel text-[11px] tracking-[0.2em] uppercase text-[#E8D8B5]/90 mb-1.5">
                    {t.attendanceLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`py-2.5 px-3 border text-xs font-cinzel tracking-[0.15em] uppercase transition-all cursor-pointer ${
                        attending === 'yes'
                          ? 'bg-[#541523] border-[#D4AF37] text-[#F7F0E5]'
                          : 'bg-[#18040A] border-[#B8892E]/30 text-[#E8D8B5]/60 hover:text-[#E8D8B5]'
                      }`}
                    >
                      {t.attendingWithJoy}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('regret')}
                      className={`py-2.5 px-3 border text-xs font-cinzel tracking-[0.15em] uppercase transition-all cursor-pointer ${
                        attending === 'regret'
                          ? 'bg-[#541523] border-[#D4AF37] text-[#F7F0E5]'
                          : 'bg-[#18040A] border-[#B8892E]/30 text-[#E8D8B5]/60 hover:text-[#E8D8B5]'
                      }`}
                    >
                      {t.cannotAttend}
                    </button>
                  </div>
                </div>

                {/* Number of Guests (if attending) */}
                {attending === 'yes' && (
                  <div>
                    <label className="block font-cinzel text-[11px] tracking-[0.2em] uppercase text-[#E8D8B5]/90 mb-1.5 flex items-center space-x-1.5">
                      <Users className="w-3 h-3 text-[#D4AF37]" />
                      <span>{t.guestsCountLabel}</span>
                    </label>
                    <div className="flex items-center space-x-3">
                      {[1, 2, 3, 4, '5+'].map((num) => {
                        const val = typeof num === 'number' ? num : 5;
                        return (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setGuestCount(val)}
                            className={`w-10 h-10 border font-cinzel text-xs transition-all cursor-pointer ${
                              guestCount === val
                                ? 'bg-[#541523] border-[#D4AF37] text-[#F7F0E5]'
                                : 'bg-[#18040A] border-[#B8892E]/30 text-[#E8D8B5]/60 hover:text-[#E8D8B5]'
                            }`}
                          >
                            {num}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Warm Blessings / Message */}
                <div>
                  <label className="block font-cinzel text-[11px] tracking-[0.2em] uppercase text-[#E8D8B5]/90 mb-1.5 flex items-center space-x-1.5">
                    <MessageSquare className="w-3 h-3 text-[#D4AF37]" />
                    <span>{t.wishesLabel}</span>
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.wishesPlaceholder}
                    className="w-full bg-[#18040A] border border-[#B8892E]/40 px-4 py-2 text-[#F7F0E5] font-sans-clean text-sm placeholder-[#E8D8B5]/30 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-gold-luxury w-full py-3 bg-[#541523] border border-[#B8892E] text-gold-gradient hover:bg-[#B8892E] hover:text-[#3B0D18] rounded-full font-cinzel text-xs tracking-[0.3em] uppercase shadow-lg hover:border-[#D4AF37] cursor-pointer flex items-center justify-center space-x-2 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-current" />
                    <span>{t.submitRsvpBtn}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

