import React, { useState, useRef } from 'react';
import { Volume2, Sparkles, CheckCircle2, Play, Activity, Waves } from 'lucide-react';

const ZONES = [
  {
    id: 'low',
    name: 'Low Sweet Spot',
    freqText: '980 Hz',
    label: 'Deep Power Thud',
    desc: 'Optimized for slow, low-bouncing subcontinent tracks.',
    color: '#F59E0B',
    bars: [0.3, 0.5, 0.8, 1.0, 0.9, 0.7, 0.5, 0.3, 0.2, 0.1],
    rating: 88
  },
  {
    id: 'mid',
    name: 'Mid Sweet Spot',
    freqText: '1200 Hz',
    label: 'Crisp Resonance',
    desc: 'The universal sweet spot profile for all-around strokeplay.',
    color: '#D4AF37',
    bars: [0.2, 0.4, 0.7, 0.9, 1.0, 1.0, 0.9, 0.7, 0.5, 0.3],
    rating: 97
  },
  {
    id: 'high',
    name: 'High Sweet Spot',
    freqText: '1450 Hz',
    label: 'High Rebound Ping',
    desc: 'Tailored for fast bouncy wickets and cross-bat pulls.',
    color: '#60A5FA',
    bars: [0.1, 0.2, 0.4, 0.6, 0.8, 0.9, 1.0, 1.0, 0.8, 0.5],
    rating: 92
  },
  {
    id: 'toe',
    name: 'Toe Strike Zone',
    freqText: '650 Hz',
    label: 'Guard Impact',
    desc: 'Dampened toe region protected by rubber toe guard.',
    color: '#94A3B8',
    bars: [0.6, 0.4, 0.3, 0.2, 0.15, 0.1, 0.1, 0.1, 0.05, 0.05],
    rating: 42
  }
];

function playPingSound(zone) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const freqMap = { low: 980, mid: 1200, high: 1450, toe: 650 };
    const freq = freqMap[zone] || 1200;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.3, ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.75, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);

    // Harmonic overtone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(freq * 0.5, ctx.currentTime + 0.15);
    gain2.gain.setValueAtTime(0.25, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.25);
    osc2.start(ctx.currentTime); osc2.stop(ctx.currentTime + 0.18);
  } catch (e) {
    console.warn('Web Audio not supported:', e);
  }
}

export default function PingSimulator() {
  const [activeZone, setActiveZone] = useState('mid');
  const [isPlaying, setIsPlaying] = useState(false);
  const [ballDropKey, setBallDropKey] = useState(0);
  const [showBall, setShowBall] = useState(false);

  const currentZone = ZONES.find((z) => z.id === activeZone);

  const triggerPing = (zoneId) => {
    setActiveZone(zoneId);
    playPingSound(zoneId);

    setIsPlaying(true);
    setShowBall(false);
    setBallDropKey((k) => k + 1);
    setTimeout(() => setShowBall(true), 50);
    setTimeout(() => {
      setIsPlaying(false);
    }, 700);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-[#d4af37]/30 bg-gradient-to-br from-[#12141a] via-[#161822] to-[#0b0c10] shadow-2xl relative overflow-hidden">

      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-56 h-56 bg-[#d4af37]/10 rounded-full blur-[80px] pointer-events-none animate-pulse-glow" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl gold-bg-gradient text-[#0b0c10] shadow-md">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-semibold block">
              Acoustic Resonance Test
            </span>
            <h3 className="font-serif-luxury text-lg font-bold text-white">
              WILLOW PING & REBOUND SIMULATOR
            </h3>
          </div>
        </div>

        <div className={`flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1 rounded-full border transition-all ${isPlaying
            ? 'text-amber-400 bg-amber-400/10 border-amber-400/30'
            : 'text-gray-500 bg-white/5 border-white/10'
          }`}>
          <Activity className={`w-3.5 h-3.5 ${isPlaying ? 'animate-bounce' : ''}`} />
          <span>{isPlaying ? 'MALLET STRIKE!' : 'READY'}</span>
        </div>
      </div>

      {/* Main Layout: Zones (left) + Visualizer (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">

        {/* Zone Selection Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ZONES.map((z) => (
            <button
              key={z.id}
              onClick={() => triggerPing(z.id)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between group ${activeZone === z.id
                  ? 'border-[#d4af37] bg-[#d4af37]/10 shadow-[0_0_20px_rgba(212,175,55,0.12)]'
                  : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-serif-luxury font-bold text-sm text-white">{z.name}</span>
                  {activeZone === z.id && <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />}
                </div>
                <span className="text-[11px] font-mono block mb-1" style={{ color: z.color }}>{z.freqText} — {z.label}</span>
                <p className="text-[11px] text-gray-400 font-light">{z.desc}</p>
              </div>
              <div className={`p-2.5 rounded-full border transition-all flex-shrink-0 ${activeZone === z.id ? 'gold-bg-gradient text-[#0b0c10]' : 'border-white/20 text-gray-300 group-hover:text-white'
                }`}>
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
            </button>
          ))}
        </div>

        {/* Right: Ball Drop + Frequency Bars */}
        <div className="lg:col-span-2 flex flex-col gap-4">

          {/* Ball Drop Animation Panel */}
          <div className="flex-1 rounded-xl bg-[#0b0c10]/80 border border-white/10 flex flex-col items-center justify-center p-4 relative overflow-hidden min-h-[140px]">
            <div className="absolute top-3 left-3">
              <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Impact Zone</span>
            </div>

            {/* Cricket Ball SVG with drop animation */}
            {showBall && (
              <div key={ballDropKey} className="animate-ball-drop">
                <svg viewBox="0 0 60 60" className="w-14 h-14 drop-shadow-lg">
                  <defs>
                    <radialGradient id="ballGrad" cx="35%" cy="30%" r="65%">
                      <stop offset="0%" stopColor="#CC2200" />
                      <stop offset="100%" stopColor="#700000" />
                    </radialGradient>
                  </defs>
                  {/* Ball body */}
                  <circle cx="30" cy="30" r="28" fill="url(#ballGrad)" />
                  {/* Seam lines */}
                  <path d="M 30 4 Q 8 18 8 30 Q 8 42 30 56" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                  <path d="M 30 4 Q 52 18 52 30 Q 52 42 30 56" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                  {/* Highlight */}
                  <circle cx="22" cy="20" r="5" fill="rgba(255,255,255,0.2)" />
                </svg>
              </div>
            )}

            {!showBall && (
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
                <span className="text-[9px] text-gray-600 uppercase tracking-widest">DROP</span>
              </div>
            )}

            {/* Ping ring animation after ball drops */}
            {isPlaying && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-3 rounded-full border-2 border-[#d4af37] animate-ping-ring opacity-70" />
            )}
          </div>

          {/* Frequency Bar Chart */}
          <div className="rounded-xl bg-[#0b0c10]/80 border border-white/10 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Waves className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Frequency Response</span>
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-1 h-16">
              {currentZone.bars.map((height, i) => (
                <div
                  key={`${activeZone}-${i}`}
                  className="flex-1 rounded-sm origin-bottom animate-freq-bar"
                  style={{
                    height: `${height * 100}%`,
                    backgroundColor: currentZone.color,
                    opacity: 0.7 + height * 0.3,
                    animationDelay: `${i * 0.04}s`,
                    animationDuration: `${0.3 + i * 0.025}s`
                  }}
                />
              ))}
            </div>

            {/* Rebound Rating */}
            <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/10">
              <span className="text-[10px] uppercase text-gray-500 tracking-widest">Rebound Rating</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${currentZone.rating}%`, backgroundColor: currentZone.color }}
                  />
                </div>
                <span className="text-xs font-bold font-mono" style={{ color: currentZone.color }}>{currentZone.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sound Test CTA */}
      <button
        onClick={() => triggerPing(activeZone)}
        className="w-full py-3.5 rounded-xl gold-bg-gradient text-[#0b0c10] font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
      >
        <Volume2 className="w-4 h-4" />
        <span>Test Mallet Strike Sound — {currentZone.name.toUpperCase()}</span>
        <Sparkles className="w-3.5 h-3.5" />
      </button>

    </div>
  );
}
