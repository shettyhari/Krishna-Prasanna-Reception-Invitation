import React from 'react';

interface OrnamentProps {
  className?: string;
  color?: string;
  size?: number;
}

/**
 * Antique Gold Royal Peacock Feather Line Art
 * Exquisite hand-engraved Indian royal aesthetic
 */
export const PeacockFeatherOrnament: React.FC<OrnamentProps> = ({
  className = '',
  color = '#B8892E',
  size = 48
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    {/* Outer Quill Curve */}
    <path
      d="M50 95 C 48 70, 42 45, 50 15 C 55 35, 52 70, 50 95"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.85"
    />
    {/* Peacock Eye Outer Oval */}
    <path
      d="M50 15 C 38 22, 38 38, 50 44 C 62 38, 62 22, 50 15 Z"
      stroke={color}
      strokeWidth="1.2"
      fill="none"
      opacity="0.9"
    />
    {/* Peacock Eye Inner Glow (Teal accent subtle hint) */}
    <ellipse
      cx="50"
      cy="29.5"
      rx="7"
      ry="9"
      stroke="#245C5A"
      strokeWidth="1"
      fill="#245C5A"
      fillOpacity="0.18"
    />
    {/* Peacock Center Gold Core */}
    <circle cx="50" cy="29.5" r="3.2" fill={color} opacity="0.85" />

    {/* Radiant Filaments / Barbs */}
    <path
      d="M44 22 C 32 18, 24 24, 20 30"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.65"
    />
    <path
      d="M56 22 C 68 18, 76 24, 80 30"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.65"
    />
    <path
      d="M40 32 C 26 30, 20 38, 16 46"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.65"
    />
    <path
      d="M60 32 C 74 30, 80 38, 84 46"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.65"
    />
    <path
      d="M44 42 C 30 44, 26 54, 24 62"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.55"
    />
    <path
      d="M56 42 C 70 44, 74 54, 76 62"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.55"
    />
    <path
      d="M47 55 C 36 60, 32 70, 32 78"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.45"
    />
    <path
      d="M53 55 C 64 60, 68 70, 68 78"
      stroke={color}
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
);

/**
 * Royal Gold Seal Monogram Emblem (Hari & Prasanna)
 */
export const RoyalMonogramSeal: React.FC<{
  className?: string;
  size?: number;
  initials?: string;
  interactive?: boolean;
}> = ({ className = '', size = 130, initials = 'H & G', interactive = false }) => (
  <div
    className={`relative flex items-center justify-center select-none ${className}`}
    style={{ width: size, height: size }}
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={interactive ? 'transition-transform duration-700 hover:scale-105' : ''}
    >
      <defs>
        <linearGradient id="sealGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4BA" />
          <stop offset="35%" stopColor="#C89943" />
          <stop offset="70%" stopColor="#E6C885" />
          <stop offset="100%" stopColor="#9A6E20" />
        </linearGradient>
        <radialGradient id="sealInnerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#541523" stopOpacity="0.8" />
          <stop offset="85%" stopColor="#3B0D18" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#24080F" stopOpacity="1" />
        </radialGradient>
      </defs>

      {/* Outer Dotted Filigree Ring */}
      <circle
        cx="80"
        cy="80"
        r="74"
        stroke="url(#sealGoldGrad)"
        strokeWidth="1"
        strokeDasharray="2 5"
        opacity="0.8"
      />
      {/* Outer Solid Ring */}
      <circle
        cx="80"
        cy="80"
        r="68"
        stroke="url(#sealGoldGrad)"
        strokeWidth="1.5"
      />
      {/* Middle Delicate Concentric Ring */}
      <circle
        cx="80"
        cy="80"
        r="63"
        stroke="url(#sealGoldGrad)"
        strokeWidth="0.8"
        opacity="0.6"
      />
      {/* Inner Fill Disc */}
      <circle
        cx="80"
        cy="80"
        r="58"
        fill="url(#sealInnerGlow)"
        stroke="url(#sealGoldGrad)"
        strokeWidth="1.2"
      />

      {/* 8 Cardinal Star/Petal Flourishes */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
        <g key={idx} transform={`rotate(${angle} 80 80)`}>
          <circle cx="80" cy="18" r="1.8" fill="url(#sealGoldGrad)" />
          <path
            d="M78 22 C 80 25, 80 25, 82 22"
            stroke="url(#sealGoldGrad)"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* Delicate Inner Ring */}
      <circle
        cx="80"
        cy="80"
        r="48"
        stroke="url(#sealGoldGrad)"
        strokeWidth="0.75"
        strokeDasharray="3 3"
        opacity="0.75"
      />
    </svg>

    {/* Center Typography Monogram */}
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
      <span
        className="font-cinzel tracking-[0.25em] text-[#D4AF37]/75 mb-0.5"
        style={{ fontSize: size * 0.09 }}
      >
        ✦
      </span>
      <span
        className="font-serif-luxury font-medium tracking-[0.03em] text-gold-gradient drop-shadow-sm"
        style={{ fontSize: size * 0.185 }}
      >
        {initials}
      </span>
      <span
        className="font-sans-clean tracking-[0.3em] uppercase text-[#E8D8B5]/80 mt-0.5"
        style={{ fontSize: size * 0.07 }}
      >
        2026
      </span>
    </div>
  </div>
);

/**
 * Elegant Horizontal Antique Gold Divider with Indian Floral Lotus / Motif Core
 */
export const LuxuryDivider: React.FC<{
  className?: string;
  width?: string;
  isLight?: boolean;
}> = ({ className = '', width = 'max-w-md', isLight = false }) => {
  const color = isLight ? '#B8892E' : '#C89943';
  return (
    <div className={`flex items-center justify-center mx-auto my-6 select-none ${width} ${className}`}>
      {/* Left Fine Line with Gradient Fade */}
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B8892E]/40 to-[#B8892E]/80" />

      {/* Central Motif */}
      <div className="flex items-center px-4 space-x-2 text-[#B8892E]">
        <span className="text-[9px] opacity-70">✦</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2 C 9 7, 7 10, 2 12 C 7 14, 9 17, 12 22 C 15 17, 17 14, 22 12 C 17 10, 15 7, 12 2 Z"
            stroke={color}
            strokeWidth="1"
            fill={color}
            fillOpacity="0.15"
          />
          <circle cx="12" cy="12" r="2" fill={color} />
        </svg>
        <span className="text-[9px] opacity-70">✦</span>
      </div>

      {/* Right Fine Line with Gradient Fade */}
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B8892E]/40 to-[#B8892E]/80" />
    </div>
  );
};

/**
 * Corner Flourish Ornament (For Royal Frames, QR frames, and Cards)
 */
export const CornerOrnament: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  color?: string;
  size?: number;
}> = ({ position, className = '', color = '#B8892E', size = 38 }) => {
  const transform = {
    'top-left': '',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)'
  }[position];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none pointer-events-none ${className}`}
      style={{ transform }}
    >
      <path
        d="M2 38 L 2 6 C 2 3.8, 3.8 2, 6 2 L 38 2"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M6 32 L 6 10 C 6 7.8, 7.8 6, 10 6 L 32 6"
        stroke={color}
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="6" cy="6" r="2" fill={color} opacity="0.9" />
      <path
        d="M10 14 C 14 14, 14 10, 14 10"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <circle cx="16" cy="16" r="1.2" fill={color} opacity="0.6" />
    </svg>
  );
};

/**
 * Elegant Gold Location Pin with Lotus / Diamond Geometry
 */
export const LuxuryLocationPin: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 54
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block select-none ${className}`}
  >
    <defs>
      <linearGradient id="pinGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5E4BA" />
        <stop offset="50%" stopColor="#B8892E" />
        <stop offset="100%" stopColor="#8E651D" />
      </linearGradient>
    </defs>
    {/* Outer Pin Body */}
    <path
      d="M30 4 C 16 4, 6 15, 6 29 C 6 45, 27 64, 30 67 C 33 64, 54 45, 54 29 C 54 15, 44 4, 30 4 Z"
      stroke="url(#pinGold)"
      strokeWidth="1.8"
      fill="#3B0D18"
      fillOpacity="0.7"
    />
    {/* Inner Concentric Rings */}
    <circle cx="30" cy="28" r="14" stroke="url(#pinGold)" strokeWidth="1" strokeDasharray="2 3" opacity="0.8" />
    <circle cx="30" cy="28" r="9" stroke="url(#pinGold)" strokeWidth="1.2" fill="#245C5A" fillOpacity="0.4" />
    {/* Center Diamond Star */}
    <path
      d="M30 22 L 32 28 L 30 34 L 28 28 Z"
      fill="url(#pinGold)"
    />
    <circle cx="30" cy="28" r="2" fill="#FFFFFF" opacity="0.9" />
  </svg>
);

/**
 * Majestic Full Peacock Engraving Composition (For Closing Section & Hero)
 */
export const RoyalPeacockEngraving: React.FC<{ className?: string; opacity?: number }> = ({
  className = '',
  opacity = 0.35
}) => (
  <svg
    viewBox="0 0 300 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full max-w-lg mx-auto select-none pointer-events-none ${className}`}
    style={{ opacity }}
  >
    <defs>
      <linearGradient id="engraveGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ECCF8D" />
        <stop offset="50%" stopColor="#B8892E" />
        <stop offset="100%" stopColor="#9A7224" />
      </linearGradient>
    </defs>

    {/* Center Symmetry Lotus Base */}
    <path
      d="M150 140 C 135 125, 110 130, 100 145 C 120 148, 140 148, 150 148 C 160 148, 180 148, 200 145 C 190 130, 165 125, 150 140 Z"
      stroke="url(#engraveGold)"
      strokeWidth="1.2"
      fill="url(#engraveGold)"
      fillOpacity="0.1"
    />

    {/* Center Crown / Feathers */}
    <path
      d="M150 138 C 146 95, 130 50, 150 15 C 170 50, 154 95, 150 138"
      stroke="url(#engraveGold)"
      strokeWidth="1.4"
    />
    <ellipse cx="150" cy="26" rx="9" ry="13" stroke="url(#engraveGold)" strokeWidth="1.2" />
    <circle cx="150" cy="26" r="4.5" fill="#245C5A" fillOpacity="0.6" stroke="url(#engraveGold)" strokeWidth="0.8" />
    <circle cx="150" cy="26" r="1.8" fill="#ECCF8D" />

    {/* Left Flank Feathers */}
    <path
      d="M148 138 C 125 100, 95 65, 90 28 C 112 55, 135 95, 148 138"
      stroke="url(#engraveGold)"
      strokeWidth="1"
    />
    <ellipse cx="94" cy="38" rx="8" ry="11" transform="rotate(-20 94 38)" stroke="url(#engraveGold)" strokeWidth="1" />
    <circle cx="94" cy="38" r="3.5" fill="#245C5A" fillOpacity="0.5" />

    <path
      d="M146 138 C 110 110, 70 85, 45 55 C 75 80, 115 110, 146 138"
      stroke="url(#engraveGold)"
      strokeWidth="0.8"
    />
    <ellipse cx="52" cy="62" rx="7" ry="10" transform="rotate(-40 52 62)" stroke="url(#engraveGold)" strokeWidth="0.9" />
    <circle cx="52" cy="62" r="3" fill="#245C5A" fillOpacity="0.4" />

    {/* Right Flank Feathers */}
    <path
      d="M152 138 C 175 100, 205 65, 210 28 C 188 55, 165 95, 152 138"
      stroke="url(#engraveGold)"
      strokeWidth="1"
    />
    <ellipse cx="206" cy="38" rx="8" ry="11" transform="rotate(20 206 38)" stroke="url(#engraveGold)" strokeWidth="1" />
    <circle cx="206" cy="38" r="3.5" fill="#245C5A" fillOpacity="0.5" />

    <path
      d="M154 138 C 190 110, 230 85, 255 55 C 225 80, 185 110, 154 138"
      stroke="url(#engraveGold)"
      strokeWidth="0.8"
    />
    <ellipse cx="248" cy="62" rx="7" ry="10" transform="rotate(40 248 62)" stroke="url(#engraveGold)" strokeWidth="0.9" />
    <circle cx="248" cy="62" r="3" fill="#245C5A" fillOpacity="0.4" />

    {/* Radiating filigree arcs */}
    <path
      d="M20 148 C 60 142, 100 144, 150 148 C 200 144, 240 142, 280 148"
      stroke="url(#engraveGold)"
      strokeWidth="0.8"
      strokeDasharray="3 4"
    />
  </svg>
);
