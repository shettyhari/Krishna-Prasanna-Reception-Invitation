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
      className="relative py-28 sm:py-36 px-6 sm:px-12 md:px-20 bg-burgundy-royal text-[#F7F0E5] overflow-hidden"
    >
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#541523]/35 rounded-full blur-[100px] pointer-events-none" />

      {/* Outer Border */}
      <div className="absolute inset-6 sm:inset-10 md:inset-16 border border-[#B8892E]/20 pointer-events-none">
        <div className="absolute inset-1.5 border border-[#B8892E]/10" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Peacock Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-3"
        >
          <PeacockFeatherOrnament size={46} color="#B8892E" />
        </motion.div>

        {/* Heading: YOUR JOURNEY TO US */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-3"
        >
          <h2 className="font-cinzel text-xl sm:text-2xl md:text-3xl tracking-[0.3em] uppercase text-gold-gradient">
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
          className="font-serif-luxury italic text-xl sm:text-2xl text-[#E8D8B5]/90 font-light mb-10 max-w-md"
        >
          &ldquo;{t.scanPrompt}&rdquo;
        </motion.p>

        {/* QR Code Presentation Box (Sophisticated Dark Gold Border Matting) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative p-7 sm:p-9 bg-[#24080F]/95 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-[#B8892E]"
        >
          {/* 4 Elegant Corner Ornaments */}
          <CornerOrnament position="top-left" className="absolute top-2 left-2" size={32} color="#D4AF37" />
          <CornerOrnament position="top-right" className="absolute top-2 right-2" size={32} color="#D4AF37" />
          <CornerOrnament position="bottom-left" className="absolute bottom-2 left-2" size={32} color="#D4AF37" />
          <CornerOrnament position="bottom-right" className="absolute bottom-2 right-2" size={32} color="#D4AF37" />

          {/* Machine Readable High-Contrast QR Code */}
          <div className="relative p-3 bg-white border border-[#B8892E]/40 shadow-inner">
            <QRCodeSVG
              value={weddingConfig.googleMapsUrl}
              size={180}
              level="H"
              includeMargin={true}
              fgColor="#24080F"
              bgColor="#FFFFFF"
            />
          </div>

          {/* Bottom Label under QR */}
          <div className="mt-4 flex items-center justify-center space-x-2 text-[#E8D8B5]/90 font-cinzel text-[10px] tracking-[0.3em] uppercase">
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
          className="font-sans-clean text-xs tracking-[0.2em] uppercase text-[#E8D8B5]/60 font-light mt-8"
        >
          {t.scanHelper}
        </motion.p>
      </div>
    </section>
  );
};

