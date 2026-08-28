import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { weddingConfig } from '../config/weddingData';
import { LuxuryDivider, PeacockFeatherOrnament } from './Ornaments';
import { Hourglass, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

interface TimeUnitProps {
  value: number;
  label: string;
  isSeconds?: boolean;
  hasBorderRight?: boolean;
}

const AnimatedTimeUnit: React.FC<TimeUnitProps> = ({
  value,
  label,
  isSeconds = false,
  hasBorderRight = true
}) => {
  const formatted = String(value).padStart(2, '0');

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -4 }}
      className={`relative flex flex-col items-center py-4 sm:py-6 px-3 sm:px-4 rounded-xl transition-all duration-300 ${
        hasBorderRight ? 'border-b sm:border-b-0 sm:border-r border-[#B8892E]/25' : ''
      } bg-[#24080F]/40 hover:bg-[#541523]/50 border border-transparent hover:border-[#B8892E]/40`}
    >
      {/* Subtle Glowing Ring on Seconds */}
      {isSeconds && (
        <motion.div
          animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-xl border border-[#D4AF37]/30 pointer-events-none"
        />
      )}

      {/* Number with smooth entry animation */}
      <div className="relative h-14 sm:h-18 md:h-20 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={formatted}
            initial={{ y: 20, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light text-gold-gradient tracking-tight"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>

      <span className="font-cinzel text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#E8D8B5]/80 mt-1 flex items-center gap-1">
        {label}
        {isSeconds && <Sparkles className="w-2.5 h-2.5 text-[#D4AF37] animate-spin" style={{ animationDuration: '4s' }} />}
      </span>
    </motion.div>
  );
};

export const CountdownSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isComplete: false
  });

  useEffect(() => {
    const targetDate = new Date(weddingConfig.eventDateIso).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isComplete: true
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        isComplete: false
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="countdown-section"
      className="relative h-screen h-[100dvh] snap-start flex flex-col items-center justify-center py-6 sm:py-10 md:py-12 px-4 sm:px-8 md:px-12 bg-burgundy-royal text-[#F7F0E5] overflow-x-hidden overflow-y-auto"
    >
      {/* Background Glow with breathing animation */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.25, 0.45, 0.25]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#541523]/40 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Decorative Outer Border */}
      <div className="absolute inset-4 sm:inset-8 md:inset-12 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Peacock Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-2 sm:mb-3"
        >
          <PeacockFeatherOrnament size={40} color="#B8892E" />
        </motion.div>

        {/* Small Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center space-x-2 mb-2"
        >
          <Hourglass className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          <span className="font-cinzel text-xs sm:text-sm tracking-[0.35em] text-[#D4AF37] uppercase">
            {t.untilCelebrate}
          </span>
          <Hourglass className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
        </motion.div>

        {/* Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Countdown Display */}
        {timeLeft.isComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="my-6 p-6 border border-[#B8892E]/60 bg-[#541523]/60 max-w-lg"
          >
            <h3 className="font-serif-luxury text-2xl sm:text-4xl text-gold-gradient tracking-wide uppercase">
              {language === 'te' ? 'వేడుక ప్రారంభమైంది' : 'The Celebration Has Begun'}
            </h3>
            <p className="font-cinzel text-xs tracking-[0.25em] text-[#E8D8B5]/80 uppercase mt-2">
              {t.venueName}
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 my-6 sm:my-8 max-w-2xl w-full"
          >
            <AnimatedTimeUnit value={timeLeft.days} label={t.days} hasBorderRight={true} />
            <AnimatedTimeUnit value={timeLeft.hours} label={t.hours} hasBorderRight={true} />
            <AnimatedTimeUnit value={timeLeft.minutes} label={t.minutes} hasBorderRight={true} />
            <AnimatedTimeUnit value={timeLeft.seconds} label={t.seconds} isSeconds={true} hasBorderRight={false} />
          </motion.div>
        )}

        {/* Target Date Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-sans-clean text-xs tracking-[0.2em] uppercase text-[#E8D8B5]/60 font-light mt-2"
        >
          {t.dateOrdinal} • {t.timeFormatted}
        </motion.p>
      </div>
    </section>
  );
};

