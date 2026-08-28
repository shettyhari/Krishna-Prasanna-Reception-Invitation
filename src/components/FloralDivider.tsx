import React from 'react';
import { motion } from 'motion/react';

interface FloralDividerProps {
  className?: string;
  color?: string;
  accentColor?: string;
  maxWidth?: string;
  animate?: boolean;
}

/**
 * FloralDivider
 * Fine engraved Indian floral motif (lotus bud, paisley scroll vines, and symmetrical floriated crest)
 * Rendered in antique gold line art for a minimalist luxury look.
 */
export const FloralDivider: React.FC<FloralDividerProps> = ({
  className = '',
  color = '#B8892E',
  accentColor = '#D4AF37',
  maxWidth = 'max-w-xl',
  animate = true,
}) => {
  return (
    <div
      className={`relative w-full ${maxWidth} mx-auto my-6 sm:my-10 flex items-center justify-center select-none pointer-events-none px-4 ${className}`}
    >
      <svg
        viewBox="0 0 700 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-h-16 overflow-visible"
      >
        {/* Left Tapering Horizontal Hairline */}
        <line
          x1="0"
          y1="40"
          x2="220"
          y2="40"
          stroke="url(#floralGoldGradLeft)"
          strokeWidth="0.8"
        />

        {/* Right Tapering Horizontal Hairline */}
        <line
          x1="480"
          y1="40"
          x2="700"
          y2="40"
          stroke="url(#floralGoldGradRight)"
          strokeWidth="0.8"
        />

        {/* Left Side Ornamental Leaf & Vine Tendrils */}
        <g stroke={color} strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Left Inner Swirl */}
          <path d="M220 40 C 235 40, 245 32, 255 28 C 265 24, 275 30, 280 38 C 285 45, 295 48, 305 45" />
          <path d="M240 37 C 248 30, 256 22, 266 22 C 274 22, 280 27, 280 34" opacity="0.7" />
          
          {/* Left Petal Buds */}
          <path d="M255 28 C 254 22, 258 17, 264 18 C 270 19, 271 25, 265 28 Z" fill={color} fillOpacity="0.12" />
          <path d="M280 38 C 284 32, 292 32, 295 38 C 298 44, 290 48, 284 45 Z" fill={color} fillOpacity="0.12" />
          
          {/* Left Small Leaf Tendril */}
          <path d="M298 46 C 304 52, 312 55, 320 53 C 328 51, 332 44, 334 40" />
          <path d="M312 55 C 314 60, 318 63, 323 61 C 327 59, 326 54, 320 53 Z" fill={color} fillOpacity="0.15" />
        </g>

        {/* Right Side Symmetrical Ornamental Leaf & Vine Tendrils */}
        <g stroke={color} strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Right Inner Swirl */}
          <path d="M480 40 C 465 40, 455 32, 445 28 C 435 24, 425 30, 420 38 C 415 45, 405 48, 395 45" />
          <path d="M460 37 C 452 30, 444 22, 434 22 C 426 22, 420 27, 420 34" opacity="0.7" />
          
          {/* Right Petal Buds */}
          <path d="M445 28 C 446 22, 442 17, 436 18 C 430 19, 429 25, 435 28 Z" fill={color} fillOpacity="0.12" />
          <path d="M420 38 C 416 32, 408 32, 405 38 C 402 44, 410 48, 416 45 Z" fill={color} fillOpacity="0.12" />
          
          {/* Right Small Leaf Tendril */}
          <path d="M402 46 C 396 52, 388 55, 380 53 C 372 51, 368 44, 366 40" />
          <path d="M388 55 C 386 60, 382 63, 377 61 C 373 59, 374 54, 380 53 Z" fill={color} fillOpacity="0.15" />
        </g>

        {/* Central Royal Indian Lotus Floral Medallion */}
        <g id="central-floral-motif">
          {/* Central Lotus Central Petal */}
          <path
            d="M350 12 C 344 24, 344 38, 350 48 C 356 38, 356 24, 350 12 Z"
            stroke={accentColor}
            strokeWidth="1.1"
            fill={color}
            fillOpacity="0.22"
          />
          {/* Central Petal Inner Spine */}
          <path d="M350 14 L 350 46" stroke={accentColor} strokeWidth="0.6" strokeDasharray="1.5 2" />

          {/* Left Lotus Petals */}
          <path
            d="M350 48 C 342 42, 332 34, 334 24 C 336 16, 345 22, 348 30 C 350 36, 350 44, 350 48 Z"
            stroke={color}
            strokeWidth="0.9"
            fill={color}
            fillOpacity="0.15"
          />
          <path
            d="M350 48 C 338 48, 322 46, 320 36 C 318 28, 328 30, 334 38 Z"
            stroke={color}
            strokeWidth="0.8"
            fill={color}
            fillOpacity="0.1"
          />

          {/* Right Lotus Petals */}
          <path
            d="M350 48 C 358 42, 368 34, 366 24 C 364 16, 355 22, 352 30 C 350 36, 350 44, 350 48 Z"
            stroke={color}
            strokeWidth="0.9"
            fill={color}
            fillOpacity="0.15"
          />
          <path
            d="M350 48 C 362 48, 378 46, 380 36 C 382 28, 372 30, 366 38 Z"
            stroke={color}
            strokeWidth="0.8"
            fill={color}
            fillOpacity="0.1"
          />

          {/* Lotus Base Calyx & Base Arc */}
          <path
            d="M336 49 C 342 53, 358 53, 364 49 C 360 55, 340 55, 336 49 Z"
            stroke={color}
            strokeWidth="0.9"
            fill={accentColor}
            fillOpacity="0.3"
          />

          {/* Hanging Drop Bead below Lotus */}
          <circle cx="350" cy="62" r="2.2" fill={accentColor} />
          <line x1="350" y1="55" x2="350" y2="59.8" stroke={color} strokeWidth="0.8" />

          {/* Flanking Delicate Accent Beads */}
          <circle cx="330" cy="40" r="1.5" fill={color} opacity="0.85" />
          <circle cx="370" cy="40" r="1.5" fill={color} opacity="0.85" />
          <circle cx="270" cy="40" r="1.2" fill={color} opacity="0.6" />
          <circle cx="430" cy="40" r="1.2" fill={color} opacity="0.6" />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="floralGoldGradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="70%" stopColor={color} stopOpacity="0.4" />
            <stop offset="100%" stopColor={color} stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="floralGoldGradRight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0.8" />
            <stop offset="30%" stopColor={color} stopOpacity="0.4" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
