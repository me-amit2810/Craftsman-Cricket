import React, { useState, useCallback } from 'react';
import { Eye, Sun, Grid, Sparkles, Volume2, VolumeX } from 'lucide-react';

const GRIP_HEX_MAP = {
  'Obsidian Black': '#141416',
  'Crimson Red': '#991B1B',
  'Royal Gold': '#D4AF37',
  'Navy Blue': '#1E3A8A',
  'Pure White': '#F8FAFC',
  'Volt Green': '#84CC16'
};

// Web Audio cricket bat ping synthesizer
function playBatPing(sweetSpot) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // Base freq depends on sweet spot
    let baseFreq = 1200;
    if (sweetSpot.toLowerCase().includes('low'))  baseFreq = 980;
    if (sweetSpot.toLowerCase().includes('high')) baseFreq = 1480;

    // Layer 1: Fundamental wooden ping
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(baseFreq * 0.25, ctx.currentTime + 0.22);
    gain1.gain.setValueAtTime(0.7, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    // Layer 2: Harmonic overtone for wood resonance
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(baseFreq * 2.1, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(baseFreq * 0.5, ctx.currentTime + 0.18);
    gain2.gain.setValueAtTime(0.3, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    // Layer 3: Low thud body impact
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(120, ctx.currentTime);
    osc3.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.12);
    gain3.gain.setValueAtTime(0.5, ctx.currentTime);
    gain3.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc3.connect(gain3);
    gain3.connect(ctx.destination);

    osc1.start(ctx.currentTime); osc1.stop(ctx.currentTime + 0.25);
    osc2.start(ctx.currentTime); osc2.stop(ctx.currentTime + 0.22);
    osc3.start(ctx.currentTime); osc3.stop(ctx.currentTime + 0.15);
  } catch (e) {
    console.warn('Web Audio not available:', e);
  }
}

export default function BatVisualizer({
  willowGrade = 'Players Reserve Grade 1+',
  sweetSpot = 'Mid Sweet Spot',
  weight = '2lb 9oz',
  handleType = 'Semi-Oval 12-Piece Cane',
  gripColor = 'Royal Gold',
  engraving = 'CRAFTSMAN #01',
  edgeThickness = '40mm',
  spineHeight = '65mm'
}) {
  const [viewAngle, setViewAngle] = useState('front');
  const [lightingMode, setLightingMode] = useState('studio');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [pingRings, setPingRings] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [sweetSpotHovered, setSweetSpotHovered] = useState(false);

  const gripHex = GRIP_HEX_MAP[gripColor] || '#D4AF37';

  const isGrade1Plus = willowGrade.includes('Grade 1+');
  const isGrade1 = willowGrade.includes('Grade 1') && !isGrade1Plus;
  const grainCount = isGrade1Plus ? 12 : isGrade1 ? 9 : 6;

  const handleMouseMove = (e) => {
    if (viewAngle !== 'orbit') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 40, y: -y * 40 });
  };

  const handleMouseLeave = () => setMousePos({ x: 0, y: 0 });

  let sweetSpotY = 270;
  if (sweetSpot.toLowerCase().includes('low'))  sweetSpotY = 320;
  if (sweetSpot.toLowerCase().includes('high')) sweetSpotY = 220;

  const handleSweetSpotClick = useCallback((e) => {
    const svg = e.currentTarget.closest('svg');
    const rect = svg.getBoundingClientRect();
    // SVG viewBox is 0 0 220 460 → scale to client
    const svgX = ((e.clientX - rect.left) / rect.width) * 220;
    const svgY = ((e.clientY - rect.top)  / rect.height) * 460;

    const id = Date.now();
    setPingRings((prev) => [...prev, { id, x: svgX, y: svgY }]);
    setTimeout(() => setPingRings((prev) => prev.filter((r) => r.id !== id)), 700);

    if (soundEnabled) playBatPing(sweetSpot);
  }, [sweetSpot, soundEnabled]);

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-[540px] rounded-2xl border p-5 flex flex-col justify-between overflow-hidden shadow-xl transition-all duration-500 select-none ${
        lightingMode === 'blueprint'
          ? 'bg-[#0a192f] border-blue-500/30 text-white'
          : lightingMode === 'glow'
          ? 'bg-gradient-to-b from-[#2C1810] via-[#1C100A] to-[#120B06] border-[#C8963E]/30 text-white'
          : 'bg-gradient-to-b from-[#FDFBF7] via-[#F5F0E8] to-[#EFE8DC] border-[#E8DFD3] text-[#2C1810]'
      }`}
    >

      {/* Background Lighting Effects */}
      {lightingMode === 'studio' && (
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#C8963E]/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
      )}
      {lightingMode === 'glow' && (
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#C8963E]/20 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
      )}
      {lightingMode === 'blueprint' && (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-40 pointer-events-none" />
      )}

      {/* Top Controls Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 bg-white/90 backdrop-blur-md p-2 rounded-xl border border-[#E8DFD3] shadow-sm">

        {/* View Angle Buttons */}
        <div className="flex items-center gap-1">
          {[
            { id: 'front', label: 'Front' },
            { id: 'side',  label: 'Profile' },
            { id: 'back',  label: 'Spine' },
            { id: 'orbit', label: '3D Orbit' }
          ].map((v) => (
            <button
              key={v.id}
              onClick={() => setViewAngle(v.id)}
              className={`px-3 py-1 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                viewAngle === v.id
                  ? 'gold-bg-gradient text-[#0b0c10] shadow-md'
                  : 'text-gray-400 hover:text-white bg-white/5'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Right Controls: Lighting + Sound Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setLightingMode('studio')}
              className={`p-1.5 rounded-lg border transition-all ${lightingMode === 'studio' ? 'border-[#d4af37] text-[#d4af37] bg-[#d4af37]/10' : 'border-white/5 text-gray-400'}`}
              title="Studio Spotlight"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLightingMode('glow')}
              className={`p-1.5 rounded-lg border transition-all ${lightingMode === 'glow' ? 'border-purple-400 text-purple-400 bg-purple-500/10' : 'border-white/5 text-gray-400'}`}
              title="Obsidian Glow"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLightingMode('blueprint')}
              className={`p-1.5 rounded-lg border transition-all ${lightingMode === 'blueprint' ? 'border-blue-400 text-blue-400 bg-blue-500/10' : 'border-white/5 text-gray-400'}`}
              title="Blueprint Grid"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-5 w-px bg-white/10" />

          <button
            onClick={() => setSoundEnabled((s) => !s)}
            className={`p-1.5 rounded-lg border transition-all ${soundEnabled ? 'border-[#d4af37]/50 text-[#d4af37] bg-[#d4af37]/10' : 'border-white/10 text-gray-500'}`}
            title={soundEnabled ? 'Mute Ping Sound' : 'Enable Ping Sound'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Audio hint label */}
      <div className="relative z-10 flex items-center gap-1.5 text-[10px] text-[#d4af37]/70 font-semibold uppercase tracking-wider px-1 -mb-2">
        <Eye className="w-3 h-3" />
        <span>Click sweet spot ring to hear willow ping</span>
      </div>

      {/* Main Render Area */}
      <div className="relative flex-1 flex items-center justify-center py-2 perspective-1000 overflow-hidden">
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
          style={{
            transform: viewAngle === 'orbit'
              ? `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg) scale(1.05)`
              : viewAngle === 'side'
              ? 'rotateY(75deg)'
              : viewAngle === 'back'
              ? 'rotateY(180deg)'
              : 'rotateY(0deg)',
            transformStyle: 'preserve-3d'
          }}
        >
          {/* SVG Bat Vector */}
          <svg
            viewBox="0 0 220 460"
            className="h-full max-h-[400px] filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] cursor-pointer"
            onClick={handleSweetSpotClick}
          >
            <defs>
              <linearGradient id="willowBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#F5E4CA" />
                <stop offset="40%"  stopColor="#E6CFAD" />
                <stop offset="70%"  stopColor="#D9B78B" />
                <stop offset="100%" stopColor="#C49B66" />
              </linearGradient>

              <linearGradient id="backSpineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#C49B66" />
                <stop offset="50%"  stopColor="#F5E4CA" />
                <stop offset="100%" stopColor="#A8804C" />
              </linearGradient>

              <linearGradient id="laserFoil" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#D4AF37" />
                <stop offset="50%"  stopColor="#FFF2B2" />
                <stop offset="100%" stopColor="#AA820A" />
              </linearGradient>

              <pattern id="gripOctagon" width="8" height="8" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill={gripHex} />
                <path d="M 0 4 L 4 0 L 8 4 L 4 8 Z" fill="rgba(0,0,0,0.3)" />
                <circle cx="4" cy="4" r="1.5" fill="rgba(255,255,255,0.15)" />
              </pattern>

              <radialGradient id="sweetSpotGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#D4AF37" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </radialGradient>
            </defs>

            {viewAngle !== 'side' ? (
              <g>
                {/* Cane Handle Core */}
                <rect x="100" y="20" width="20" height="120" rx="10" fill="#C29B67" stroke="#4A3622" strokeWidth="1" />
                {/* Rubber Grip Covering */}
                <rect x="98" y="22" width="24" height="115" rx="11" fill="url(#gripOctagon)" stroke="rgba(0,0,0,0.5)" strokeWidth="1.5" />
                {/* Grip Spiral Ridge Lines */}
                {[35, 52, 69, 86, 103, 120].map((y, i) => (
                  <line key={i} x1="98" y1={y} x2="122" y2={y + 3} stroke="rgba(0,0,0,0.4)" strokeWidth="1.8" />
                ))}
                {/* Handle Cone Transition */}
                <polygon points="94,137 126,137 130,150 90,150" fill={gripHex} opacity="0.95" stroke="rgba(0,0,0,0.4)" strokeWidth="1" />

                {/* Main Willow Blade */}
                <path
                  d="M 90 150 C 80 165, 58 190, 58 230 L 58 395 C 58 425, 78 440, 110 440 C 142 440, 162 425, 162 395 L 162 230 C 162 190, 140 165, 130 150 Z"
                  fill={viewAngle === 'back' ? 'url(#backSpineGrad)' : 'url(#willowBaseGrad)'}
                  stroke="#8C6438"
                  strokeWidth="1.5"
                />

                {/* Willow Grain Lines */}
                {viewAngle === 'front' && [...Array(grainCount)].map((_, i) => {
                  const xPos = 65 + i * (90 / grainCount);
                  return (
                    <path key={i} d={`M ${xPos} 190 Q ${xPos + (i % 2 === 0 ? 3 : -2)} 310 ${xPos + 1} 435`} stroke="#8A5A2B" strokeWidth="0.8" opacity="0.5" />
                  );
                })}

                {/* Back View Spine */}
                {viewAngle === 'back' && (
                  <g>
                    <line x1="110" y1="150" x2="110" y2="438" stroke="rgba(0,0,0,0.25)" strokeWidth="4" />
                    <path d="M 110 200 Q 145 280 110 390" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="3" />
                    <path d="M 110 200 Q 75 280 110 390"  fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="3" />
                  </g>
                )}

                {/* Sweet Spot Zone — Clickable & Hoverable */}
                <g
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setSweetSpotHovered(true)}
                  onMouseLeave={() => setSweetSpotHovered(false)}
                >
                  {/* Radial glow fill */}
                  <ellipse cx="110" cy={sweetSpotY} rx="42" ry="30" fill="url(#sweetSpotGlow)" />
                  {/* Dashed ring */}
                  <ellipse
                    cx="110" cy={sweetSpotY} rx="42" ry="30"
                    fill="rgba(212,175,55,0.07)"
                    stroke="#D4AF37"
                    strokeWidth={sweetSpotHovered ? "2.5" : "1.5"}
                    strokeDasharray="4 4"
                    style={{ transition: 'stroke-width 0.2s' }}
                  />
                  {/* Inner dot */}
                  <circle cx="110" cy={sweetSpotY} r="4" fill="#D4AF37" opacity={sweetSpotHovered ? "0.9" : "0.5"} />
                </g>

                {/* Animated Ping Rings */}
                {pingRings.map((ring) => (
                  <circle
                    key={ring.id}
                    cx={ring.x} cy={ring.y} r="8"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="2"
                    className="animate-ping-ring"
                  />
                ))}

                {/* Brand Decal */}
                <g>
                  <path d="M 76 185 L 144 185 L 140 240 L 80 240 Z" fill="#0E1017" stroke="#D4AF37" strokeWidth="1" />
                  <text x="110" y="215" textAnchor="middle" fill="#D4AF37" fontSize="10" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">CRAFTSMAN</text>
                  <text x="110" y="230" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="bold" fontFamily="Outfit" letterSpacing="3">ATELIER</text>
                </g>

                {/* Laser Engraving */}
                {engraving && viewAngle === 'front' && (
                  <g>
                    <rect x="80" y="340" width="60" height="20" rx="4" fill="rgba(0,0,0,0.3)" stroke="#8C6438" strokeWidth="0.8" />
                    <text x="110" y="354" textAnchor="middle" fill="url(#laserFoil)" fontSize="9" fontWeight="bold" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
                      {engraving}
                    </text>
                  </g>
                )}

                {/* Rubber Toe Guard */}
                <path d="M 60 415 C 70 438, 150 438, 160 415 L 161 432 C 145 444, 75 444, 59 432 Z" fill="#121212" />
              </g>
            ) : (
              /* Side Profile View */
              <g>
                <rect x="105" y="20" width="16" height="120" rx="8" fill="url(#gripOctagon)" stroke="#333" strokeWidth="1.5" />
                <path
                  d={`M 100 140 C 95 180, 85 220, ${sweetSpotY === 320 ? '70' : '80'} ${sweetSpotY} C 85 360, 95 410, 98 438 L 122 438 C 125 410, 132 360, ${sweetSpotY === 320 ? '145' : '135'} ${sweetSpotY} C 125 220, 115 180, 112 140 Z`}
                  fill="url(#willowBaseGrad)"
                  stroke="#8C6438"
                  strokeWidth="1.5"
                />
                <path d={`M 112 140 Q ${sweetSpotY === 320 ? '148' : '138'} ${sweetSpotY} 122 438`} fill="none" stroke="#D4AF37" strokeWidth="2" />
                <g>
                  <line x1="135" y1={sweetSpotY} x2="185" y2={sweetSpotY} stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="135" cy={sweetSpotY} r="3" fill="#D4AF37" />
                  <rect x="155" y={sweetSpotY - 12} width="55" height="24" rx="4" fill="#0B0C10" stroke="#D4AF37" strokeWidth="1" />
                  <text x="182" y={sweetSpotY + 3} textAnchor="middle" fill="#D4AF37" fontSize="8" fontWeight="bold" fontFamily="Outfit">{edgeThickness} EDGE</text>
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Bottom Spec Footer */}
      <div className="relative z-20 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-[#E8DFD3] shadow-sm flex flex-wrap items-center justify-between text-xs gap-2">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-[#9B8B7A] font-semibold block">Sweet Spot</span>
            <span className="font-serif-luxury font-bold text-[#8A5A16]">{sweetSpot}</span>
          </div>
          <div className="h-6 w-px bg-[#E8DFD3]" />
          <div>
            <span className="text-[9px] uppercase tracking-widest text-[#9B8B7A] font-semibold block">Edge & Spine</span>
            <span className="font-serif-luxury font-bold text-[#2C1810]">{edgeThickness} / {spineHeight}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] uppercase tracking-widest px-2.5 py-1 rounded bg-[#F5F0E8] text-[#8A5A16] border border-[#E8DFD3] font-semibold">
            {willowGrade.split(' ')[0]} {willowGrade.split(' ')[1] || ''}
          </span>
          <span className="text-[9px] uppercase tracking-widest px-2.5 py-1 rounded bg-[#F5F0E8] text-[#2C1810] border border-[#E8DFD3] font-semibold">
            {weight}
          </span>
        </div>
      </div>

    </div>
  );
}
