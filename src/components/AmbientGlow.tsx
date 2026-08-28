import React from 'react';
import { motion } from 'motion/react';

interface AmbientGlowProps {
  color?: string;
  size?: number;
  duration?: number;
  className?: string;
}

/**
 * Reusable slow-breathing radial glow used as an ambient background
 * animation layer across the full-screen story sections.
 */
export const AmbientGlow: React.FC<AmbientGlowProps> = ({
  color = 'rgba(84, 21, 35, 0.4)',
  size = 620,
  duration = 8,
  className = ''
}) => (
  <motion.div
    aria-hidden="true"
    animate={{
      scale: [1, 1.15, 1],
      opacity: [0.55, 0.9, 0.55]
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut'
    }}
    style={{
      width: size,
      height: size,
      background: color,
      filter: 'blur(120px)'
    }}
    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none ${className}`}
  />
);
