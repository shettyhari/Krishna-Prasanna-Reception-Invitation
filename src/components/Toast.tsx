import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-2.5 px-6 py-3 bg-[#24080F]/95 border border-[#B8892E] text-[#F7F0E5] shadow-2xl backdrop-blur-md"
        >
          <div className="w-5 h-5 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
            <Check className="w-3 h-3" />
          </div>
          <span className="font-cinzel text-xs tracking-[0.2em] uppercase text-gold-gradient">
            {message}
          </span>
          <Sparkles className="w-3 h-3 text-[#D4AF37] opacity-80" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
