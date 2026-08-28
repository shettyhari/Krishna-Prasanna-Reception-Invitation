import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { weddingConfig } from '../config/weddingData';
import { useLanguage } from '../context/LanguageContext';
import {
  MapPin,
  Navigation,
  Compass,
  Sparkles,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  Info,
  Car,
  CheckCircle2
} from 'lucide-react';

interface LandmarkMarker {
  id: string;
  name: string;
  nameTe: string;
  type: 'venue' | 'junction' | 'temple';
  x: number; // percentage
  y: number; // percentage
  desc: string;
  descTe: string;
  distance: string;
  distanceTe: string;
}

export const StylizedVenueMap: React.FC = () => {
  const { language } = useLanguage();
  const [activeMarker, setActiveMarker] = useState<string>('venue');
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const landmarks: LandmarkMarker[] = [
    {
      id: 'venue',
      name: 'Mayoora Farms Stay',
      nameTe: 'మయూర ఫార్మ్స్ స్టే',
      type: 'venue',
      x: 58,
      y: 44,
      desc: 'Reception Venue • Thimmapuram, Chikatamidi, Bommalaramaram',
      descTe: 'వివాహ విందు వేదిక • తిమ్మాపురం, చీకటిమామిడి, బొమ్మలరామారం',
      distance: 'Main Destination',
      distanceTe: 'ప్రధాన వేదిక'
    },
    {
      id: 'keesara',
      name: 'Keesara Gutta / Keesara X-Road',
      nameTe: 'కీసర గుట్ట / కీసర చౌరస్తా',
      type: 'temple',
      x: 28,
      y: 35,
      desc: 'Historic Keesara Route Connection',
      descTe: 'కీసర మార్గం & చారిత్రక క్షేత్రం',
      distance: '~18 Mins to Venue',
      distanceTe: '~18 నిమిషాల ప్రయాణం'
    },
    {
      id: 'orr',
      name: 'Outer Ring Road (Ghatkesar Exit 9)',
      nameTe: 'ఔటర్ రింగ్ రోడ్ (ఘట్కేసర్ ఎగ్జిట్ 9)',
      type: 'junction',
      x: 22,
      y: 72,
      desc: 'Expressway Access from Hyderabad City',
      descTe: 'హైదరాబాద్ నగరం నుండి ఎక్స్‌ప్రెస్‌వే మార్గం',
      distance: '~25 Mins to Venue',
      distanceTe: '~25 నిమిషాల ప్రయాణం'
    },
    {
      id: 'bommalaram',
      name: 'Bommalaramaram Centre',
      nameTe: 'బొమ్మలరామారం సెంటర్',
      type: 'junction',
      x: 78,
      y: 58,
      desc: 'Mandal Headquarters Junction',
      descTe: 'మండల కేంద్రం జంక్షన్',
      distance: '~8 Mins to Venue',
      distanceTe: '~8 నిమిషాల ప్రయాణం'
    }
  ];

  const currentMarker = landmarks.find((m) => m.id === activeMarker) || landmarks[0];

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.15, 1.3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.15, 0.9));

  return (
    <div className="w-full max-w-2xl mx-auto my-2 sm:my-3 relative">
      {/* Luxury Framing Container */}
      <div
        id="interactive-venue-map-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative bg-[#1E040B]/95 border-2 border-[#B8892E]/60 rounded-xl p-2.5 sm:p-3.5 shadow-2xl overflow-hidden backdrop-blur-md transition-all duration-500 hover:border-[#D4AF37] hover:shadow-[0_0_35px_rgba(212,175,55,0.2)]"
      >
        {/* Map Header Bar */}
        <div className="flex items-center justify-between px-2 py-1 mb-1.5 border-b border-[#B8892E]/25 text-[#E8D8B5]">
          <div className="flex items-center space-x-2">
            <Compass className="w-4 h-4 text-[#D4AF37] animate-[spin_12s_linear_infinite]" />
            <span className="font-cinzel text-[11px] sm:text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              {language === 'te' ? 'వేదిక ఇంటరాక్టివ్ మ్యాప్' : 'Interactive Venue Navigator'}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Coordinates Badge */}
            <span className="hidden sm:inline-block font-sans-clean text-[10px] text-[#E8D8B5]/60 tracking-wider">
              17.5186° N, 78.7188° E
            </span>

            {/* Map Controls */}
            <div className="flex items-center space-x-1 bg-[#120207] border border-[#B8892E]/40 rounded-full px-1.5 py-0.5">
              <button
                onClick={handleZoomIn}
                className="p-1 text-[#E8D8B5]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-3 h-3" />
              </button>
              <span className="text-[#B8892E]/40 text-[10px]">|</span>
              <button
                onClick={handleZoomOut}
                className="p-1 text-[#E8D8B5]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Stylized Vector Map Stage */}
        <div className="relative aspect-[16/9] sm:aspect-[16/6] w-full rounded-lg overflow-hidden bg-[#120207] border border-[#B8892E]/30 cursor-crosshair">
          {/* Zoomable Inner Canvas Container */}
          <motion.div
            animate={{ scale: zoomLevel }}
            transition={{ type: 'spring', damping: 20, stiffness: 120 }}
            className="relative w-full h-full"
          >
            {/* Dark Velvet Topographic Grid Texture */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="absolute inset-0 bg-radial-vignette opacity-80" />

            {/* Stylized Vector Roads & Highway Network (SVGs) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 800 450"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Gold Gradient for Primary Route */}
                <linearGradient id="goldRoadGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8A6318" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#F9E496" stopOpacity="1" />
                </linearGradient>

                {/* Secondary Road Gradient */}
                <linearGradient id="subtleRoadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B8892E" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#B8892E" stopOpacity="0.35" />
                </linearGradient>

                {/* Pulsing Glow Filter */}
                <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background Secondary Connecting Roads */}
              <path
                d="M 50 120 Q 220 180 350 160 T 650 140 T 780 190"
                stroke="url(#subtleRoadGrad)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <path
                d="M 120 400 Q 240 280 400 320 T 720 300"
                stroke="url(#subtleRoadGrad)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <path
                d="M 600 50 Q 520 200 620 380"
                stroke="url(#subtleRoadGrad)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />

              {/* Major Highway 1: Keesara / Outer Corridor to Venue */}
              <path
                d="M 160 320 C 220 220 280 180 464 198"
                stroke="url(#goldRoadGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#goldGlow)"
              />

              {/* Major Highway 2: Hyderabad ORR Ghatkesar to Bommalaramaram / Venue */}
              <path
                d="M 220 160 C 320 170 380 240 464 198"
                stroke="url(#goldRoadGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                filter="url(#goldGlow)"
              />

              {/* Direct Access Road into Mayoora Farms */}
              <path
                d="M 464 198 L 624 260"
                stroke="#B8892E"
                strokeWidth="3"
                strokeDasharray="5 3"
                strokeLinecap="round"
              />

              {/* Moving Route Light Particle Simulation */}
              <circle r="4" fill="#FFE58F">
                <animateMotion
                  path="M 160 320 C 220 220 280 180 464 198"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="3" fill="#FFE58F">
                <animateMotion
                  path="M 220 160 C 320 170 380 240 464 198"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>

            {/* Interactive Landmark Pins */}
            {landmarks.map((marker) => {
              const isSelected = activeMarker === marker.id;
              const isVenue = marker.type === 'venue';

              return (
                <div
                  key={marker.id}
                  style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    onClick={() => setActiveMarker(marker.id)}
                    onMouseEnter={() => setActiveMarker(marker.id)}
                    className="relative group/pin p-1 cursor-pointer focus:outline-none"
                    aria-label={marker.name}
                  >
                    {/* Concentric Pulsing Waves for Venue */}
                    {isVenue && (
                      <>
                        <span className="absolute -inset-3 rounded-full border-2 border-[#D4AF37] opacity-75 animate-ping" />
                        <span className="absolute -inset-6 rounded-full bg-[#D4AF37]/15 animate-pulse" />
                      </>
                    )}

                    {/* Gold Marker Pin Badge */}
                    <div
                      className={`relative flex items-center justify-center transition-all duration-300 ${
                        isVenue
                          ? 'w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#FFE58F] via-[#D4AF37] to-[#8A6318] text-[#24060E] shadow-[0_0_20px_rgba(212,175,55,0.7)] border-2 border-[#FFF2B2] scale-110'
                          : isSelected
                          ? 'w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D4AF37] text-[#24060E] border border-white scale-110 shadow-lg'
                          : 'w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#3B0D18]/90 text-[#D4AF37] border border-[#B8892E]/60 hover:border-[#D4AF37] hover:scale-105'
                      }`}
                    >
                      {isVenue ? (
                        <MapPin className="w-5 h-5 sm:w-6 sm:h-6 fill-current animate-bounce" />
                      ) : (
                        <Navigation className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
                      )}
                    </div>

                    {/* Small Permanent Label Tag */}
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-1.5 whitespace-nowrap px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-cinzel tracking-wider uppercase backdrop-blur-md transition-all duration-300 pointer-events-none shadow-md ${
                        isVenue
                          ? 'bg-[#541523]/95 text-[#FFE58F] border border-[#D4AF37] font-semibold'
                          : isSelected
                          ? 'bg-[#20060D]/90 text-[#D4AF37] border border-[#B8892E]/60'
                          : 'bg-black/70 text-[#E8D8B5]/70 border border-transparent'
                      }`}
                    >
                      {language === 'te' ? marker.nameTe : marker.name}
                    </div>
                  </button>
                </div>
              );
            })}
          </motion.div>

          {/* Floating Hover Instruction Overlay */}
          <div className="absolute top-2 left-2 z-30 pointer-events-none">
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-black/65 backdrop-blur-md rounded-full border border-[#B8892E]/30 text-[9px] sm:text-[10px] font-cinzel text-[#E8D8B5]/90 tracking-wider uppercase">
              <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
              <span>{language === 'te' ? 'వివరాల కోసం మార్కర్‌పై హోవర్ చేయండి' : 'Hover markers for route details'}</span>
            </span>
          </div>
        </div>

        {/* Location Details Reveal Box (Dynamically updates on marker hover / selection) */}
        <div className="mt-2 sm:mt-2.5 p-2.5 sm:p-3 rounded-lg bg-[#140207] border border-[#B8892E]/40 text-left relative overflow-hidden transition-all duration-300">
          {/* Subtle Ambient Radial Highlight */}
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#541523]/40 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
            <div className="space-y-1 max-w-md">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded-full bg-[#541523] border border-[#B8892E]/50 text-[#D4AF37] text-[9px] font-cinzel uppercase tracking-widest font-semibold flex items-center space-x-1">
                  <Car className="w-2.5 h-2.5" />
                  <span>{language === 'te' ? currentMarker.distanceTe : currentMarker.distance}</span>
                </span>
                <span className="font-sans-clean text-[10px] text-[#E8D8B5]/50 uppercase tracking-widest">
                  {currentMarker.type === 'venue'
                    ? (language === 'te' ? 'వేడుక గమ్యస్థానం' : 'Official Venue')
                    : (language === 'te' ? 'మార్గ సూచిక' : 'Key Waypoint')}
                </span>
              </div>

              <h4 className="font-serif-luxury text-base sm:text-lg text-gold-gradient font-light leading-tight">
                {language === 'te' ? currentMarker.nameTe : currentMarker.name}
              </h4>

              <p className="font-sans-clean text-xs text-[#E8D8B5]/80 leading-relaxed">
                {language === 'te' ? currentMarker.descTe : currentMarker.desc}
              </p>
            </div>

            {/* Action Buttons: Navigate to Mayoora Farms on Google Maps */}
            <div className="flex items-center space-x-2 pt-1 sm:pt-0">
              <a
                href={weddingConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-luxury w-full sm:w-auto px-4 py-2.5 bg-[#541523] hover:bg-[#B8892E] hover:text-[#3B0D18] border border-[#B8892E] text-gold-gradient rounded-full font-cinzel text-[10px] sm:text-[11px] tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center space-x-2 shadow-md cursor-pointer whitespace-nowrap"
              >
                <Navigation className="w-3 h-3 text-current" />
                <span>{language === 'te' ? 'గూగుల్ మ్యాప్స్' : 'Open in Google Maps'}</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-70" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
