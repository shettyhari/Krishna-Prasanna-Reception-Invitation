import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

interface ScrollRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  tiltAngle?: number;
  amount?: number | 'some' | 'all';
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 1.1,
  yOffset = 45,
  tiltAngle = 4,
  amount = 0.15,
  ...props
}) => {
  return (
    <div className="w-full [perspective:1200px]">
      <motion.div
        initial={{
          opacity: 0,
          y: yOffset,
          rotateX: tiltAngle,
          scale: 0.985,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
        }}
        viewport={{ once: true, amount }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1], // Luxurious smooth cinematic deceleration
        }}
        style={{
          transformStyle: 'preserve-3d',
          transformOrigin: '50% 100%',
          willChange: 'transform, opacity',
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
};

