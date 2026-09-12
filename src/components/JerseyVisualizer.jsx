import React, { useState } from 'react';
import { RotateCcw, Shirt } from 'lucide-react';

const JERSEY_PRIMARY_HEX = {
  'Royal Obsidian':    '#0b162c',
  'Emerald Volt':      '#042718',
  'Crimson Gold':      '#2a0505',
  'Midnight Obsidian': '#0b0c10',
  'Carbon Silver':     '#2d3340'
};

const JERSEY_ACCENT_HEX = {
  Gold:         '#E3A325',
  White:        '#FAFAFA',
  Black:        '#111111',
  'Volt Green': '#BAF120'
};

export default function JerseyVisualizer({
  jerseySize,
  jerseyFabric,
  jerseyCollar,
  jerseyPrimaryColor,
  jerseyAccentColor,
  jerseyName,
  jerseyNumber
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  const primaryHex = JERSEY_PRIMARY_HEX[jerseyPrimaryColor] || JERSEY_PRIMARY_HEX['Midnight Obsidian'];
  const accentHex  = JERSEY_ACCENT_HEX[jerseyAccentColor]   || JERSEY_ACCENT_HEX['Gold'];

  // Jersey SVG body shapes (shared between front/back)
  const JerseyShape = ({ showBack }) => (
    <svg viewBox="0 0 300 320" className="h-[300px] drop-shadow-[0_15px_25px_rgba(0,0,0,0.7)] relative z-10 transition-all duration-500">
      <defs>
        <linearGradient id={`jerseyGrad-${showBack ? 'back' : 'front'}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor={primaryHex} />
          <stop offset="100%" stopColor="#08090c" />
        </linearGradient>

        {/* Gold foil shimmer for name/number */}
        <linearGradient id="goldFoilGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#D4AF37" />
          <stop offset="40%"  stopColor="#FFF2B2" />
          <stop offset="60%"  stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#AA820A" />
        </linearGradient>

        <filter id="goldGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Left Sleeve */}
      <polygon points="80,60 20,100 45,150 90,110" fill={primaryHex} stroke={accentHex} strokeWidth="1" />
      {/* Right Sleeve */}
      <polygon points="220,60 280,100 255,150 210,110" fill={primaryHex} stroke={accentHex} strokeWidth="1" />

      {/* Sleeve Accent Trims */}
      <polygon points="20,100 30,107 50,140 45,150" fill={accentHex} />
      <polygon points="280,100 270,107 250,140 255,150" fill={accentHex} />

      {/* Main Torso */}
      <path
        d="M 80 60 L 120 40 L 180 40 L 220 60 L 215 280 L 85 280 Z"
        fill={`url(#jerseyGrad-${showBack ? 'back' : 'front'})`}
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1.5"
      />

      {/* Side Ventilation Panels */}
      <path d="M 85 110 L 95 280 L 85 280 Z" fill={accentHex} opacity="0.8" />
      <path d="M 215 110 L 205 280 L 215 280 Z" fill={accentHex} opacity="0.8" />

      {/* Collar */}
      {jerseyCollar === 'V-Neck' ? (
        <polygon points="120,40 150,90 180,40 165,40 150,70 135,40" fill={accentHex} />
      ) : jerseyCollar === 'Henley Polo' ? (
        <g>
          <path d="M 120 40 Q 150 65 180 40 L 175 40 Q 150 60 125 40 Z" fill={accentHex} />
          <rect x="144" y="55" width="12" height="40" fill={accentHex} />
        </g>
      ) : (
        <path d="M 120 40 Q 150 70 180 40 L 172 40 Q 150 58 128 40 Z" fill={accentHex} />
      )}

      {!showBack ? (
        /* FRONT: Chest logo */
        <g>
          <circle cx="150" cy="120" r="18" fill="rgba(0,0,0,0.45)" stroke={accentHex} strokeWidth="1" />
          <text x="150" y="124" textAnchor="middle" fill={accentHex} fontSize="10" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif">CC</text>
          {/* Front fabric texture hint */}
          {[100, 150, 200, 250].map((y) => (
            <line key={y} x1="90" y1={y} x2="210" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          ))}
        </g>
      ) : (
        /* BACK: Player name + squad number with gold foil */
        <g filter="url(#goldGlow)">
          {jerseyName && jerseyName.trim() && (
            <text
              x="150" y="155"
              textAnchor="middle"
              fill="url(#goldFoilGrad)"
              fontSize="16"
              fontWeight="bold"
              fontFamily="Plus Jakarta Sans, sans-serif"
              letterSpacing="3"
            >
              {jerseyName.toUpperCase()}
            </text>
          )}

          {jerseyNumber && jerseyNumber.trim() ? (
            <text
              x="150" y="250"
              textAnchor="middle"
              fill="url(#goldFoilGrad)"
              fontSize="72"
              fontWeight="900"
              fontFamily="Plus Jakarta Sans, sans-serif"
              opacity="0.95"
            >
              {jerseyNumber}
            </text>
          ) : (
            <text x="150" y="220" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="12" fontFamily="Outfit" letterSpacing="2">
              CRAFTSMAN ATHLETIC
            </text>
          )}
        </g>
      )}
    </svg>
  );

  return (
    <div className="relative w-full perspective-1000">
      {/* Header Controls */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <Shirt className="w-3.5 h-3.5 text-[#d4af37]" />
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
            {isFlipped ? 'Back View · Name & Number' : 'Front View · Chest Crest'}
          </span>
        </div>
        <button
          onClick={() => setIsFlipped((f) => !f)}
          className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-[#d4af37] border border-[#d4af37]/30 px-3 py-1.5 rounded-lg hover:bg-[#d4af37]/10 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          {isFlipped ? 'Show Front' : 'View Back'}
        </button>
      </div>

      {/* 3D Flip Container */}
      <div className="relative w-full h-[420px]" style={{ perspective: '1000px' }}>
        <div
          className={`flip-card-inner w-full h-full relative`}
          style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {/* FRONT FACE */}
          <div className="flip-card-front absolute inset-0 w-full h-full bg-gradient-to-b from-[#FDFBF7] to-[#F5F0E8] rounded-xl border border-[#E8DFD3] p-6 flex flex-col items-center justify-center overflow-hidden shadow-inner">
            {/* Glow */}
            <div className="absolute w-[250px] h-[250px] rounded-full blur-[80px] opacity-15 pointer-events-none" style={{ backgroundColor: accentHex }} />
            {/* Grid bg */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #2C1810 1px, transparent 1px), linear-gradient(to bottom, #2C1810 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            {/* Spec badges */}
            <div className="absolute top-4 left-4 flex gap-2 z-10">
              <span className="bg-white/90 border border-[#E8DFD3] px-2.5 py-1 rounded text-[10px] font-mono text-[#8A5A16] font-bold tracking-wider uppercase shadow-xs">SIZE {jerseySize}</span>
              <span className="bg-white/90 border border-[#E8DFD3] px-2.5 py-1 rounded text-[10px] font-mono text-[#5C4A3A] uppercase shadow-xs">{jerseyFabric?.split(' ')[0]}</span>
            </div>
            <div className="absolute top-4 right-4 z-10">
              <span className="bg-[#F5F0E8] border border-[#E8DFD3] text-[#8A5A16] px-2.5 py-1 rounded text-[10px] font-mono font-semibold uppercase">{jerseyCollar}</span>
            </div>

            <JerseyShape showBack={false} />

            <div className="absolute bottom-3 left-0 w-full text-center">
              <span className="text-[10px] font-mono text-[#9B8B7A] tracking-widest uppercase font-semibold">FRONT · {jerseyPrimaryColor}</span>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="flip-card-back absolute inset-0 w-full h-full bg-gradient-to-b from-[#FDFBF7] to-[#F5F0E8] rounded-xl border border-[#C8963E]/30 p-6 flex flex-col items-center justify-center overflow-hidden shadow-inner">
            {/* Animated gold glow accent */}
            <div className="absolute w-[300px] h-[300px] rounded-full blur-[100px] opacity-15 pointer-events-none animate-pulse-glow" style={{ backgroundColor: '#C8963E' }} />
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #2C1810 1px, transparent 1px), linear-gradient(to bottom, #2C1810 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <JerseyShape showBack={true} />

            <div className="absolute bottom-3 left-0 w-full text-center">
              <span className="shimmer-text text-[10px] font-mono tracking-widest uppercase font-bold">GOLD FOIL SUBLIMATION PRINT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
