import React from 'react';
import { motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { weddingConfig } from '../config/weddingData';
import { PeacockFeatherOrnament, CornerOrnament, LuxuryDivider } from './Ornaments';
import { QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const LocationQrSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="qr-section"
      className="relative min-h-screen min-h-[100dvh] snap-start flex flex-col items-center justify-center py-8 sm:py-12 md:py-14 px-4 sm:px-8 md:px-12 bg-burgundy-royal text-[#F7F0E5] overflow-hidden"
    >
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#541523]/35 rounded-full blur-[100px] pointer-events-none" />

      {/* Outer Border */}
      <div className="absolute inset-4 sm:inset-8 md:inset-12 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
        {/* Peacock Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-2"
        >
          <PeacockFeatherOrnament size={40} color="#B8892E" />
        </motion.div>

        {/* Heading: YOUR JOURNEY TO US */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-2"
        >
          <h2 className="font-cinzel text-lg sm:text-2xl md:text-3xl tracking-[0.3em] uppercase text-gold-gradient">
            {t.journeyTitle}
          </h2>
        </motion.div>

        {/* Luxury Gold Divider */}
        <LuxuryDivider width="max-w-xs" />

        {/* Description Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-serif-luxury italic text-lg sm:text-xl md:text-2xl text-[#E8D8B5]/90 font-light my-3 sm:my-4 max-w-md"
        >
          &ldquo;{t.scanPrompt}&rdquo;
        </motion.p>

        {/* QR Code Presentation Box (Sophisticated Dark Gold Border Matting) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative p-5 sm:p-7 bg-[#24080F]/95 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-[#B8892E]"
        >
          {/* 4 Elegant Corner Ornaments */}
          <CornerOrnament position="top-left" className="absolute top-2 left-2" size={28} color="#D4AF37" />
          <CornerOrnament position="top-right" className="absolute top-2 right-2" size={28} color="#D4AF37" />
          <CornerOrnament position="bottom-left" className="absolute bottom-2 left-2" size={28} color="#D4AF37" />
          <CornerOrnament position="bottom-right" className="absolute bottom-2 right-2" size={28} color="#D4AF37" />

          {/* Machine Readable High-Contrast QR Code */}
          <div className="relative p-2.5 bg-white border border-[#B8892E]/40 shadow-inner">
            <QRCodeSVG
              value={weddingConfig.googleMapsUrl}
              size={160}
              level="H"
              includeMargin={true}
              fgColor="#24080F"
              bgColor="#FFFFFF"
            />
          </div>

          {/* Bottom Label under QR */}
          <div className="mt-3 flex items-center justify-center space-x-2 text-[#E8D8B5]/90 font-cinzel text-[10px] tracking-[0.25em] uppercase">
            <QrCode className="w-3 h-3 text-[#D4AF37]" />
            <span>{t.scanTitle}</span>
          </div>
        </motion.div>

        {/* Explanatory Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-sans-clean text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#E8D8B5]/60 font-light mt-4"
        >
          {t.scanHelper}
        </motion.p>
      </div>
    </section>
  );
};

