import React from 'react';
import { Sparkles, ArrowRight, Hammer, Shirt, Star } from 'lucide-react';
import logo from '../assets/logo.png';
import batHeroReal from '../assets/hero.png';

// Gold dust particle configuration (softer for light bg)
const PARTICLES = [
  { top: '15%', left: '10%', size: 3, delay: '0s',   dur: '4s',  opacity: 0.35 },
  { top: '30%', left: '80%', size: 2, delay: '1s',   dur: '5s',  opacity: 0.25 },
  { top: '60%', left: '5%',  size: 4, delay: '0.5s', dur: '6s',  opacity: 0.2 },
  { top: '70%', left: '90%', size: 2, delay: '2s',   dur: '4.5s',opacity: 0.3 },
  { top: '45%', left: '50%', size: 3, delay: '1.5s', dur: '5.5s',opacity: 0.15 },
  { top: '80%', left: '60%', size: 2, delay: '0.8s', dur: '4s',  opacity: 0.25 },
  { top: '20%', left: '40%', size: 1.5,delay:'2.5s', dur: '6s',  opacity: 0.2 },
  { top: '55%', left: '25%', size: 2.5,delay:'0.3s', dur: '5s',  opacity: 0.3 },
];

export default function Hero({ onOpenManufacturerModal, onOpenCollection, onOpenJerseys }) {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{ background: 'linear-gradient(180deg, #FDFBF7 0%, #F5F0E8 100%)' }}>

      {/* ──────── Ambient Background Layers ──────── */}

      {/* Primary warm radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, rgba(200,150,62,0.08) 0%, transparent 70%)' }}
      />

      {/* Secondary warm cream glow */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none animate-float-slow"
        style={{ background: 'radial-gradient(circle, rgba(245,240,232,0.6) 0%, transparent 70%)' }}
      />

      {/* Subtle warm accent top right */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(200,150,62,0.1) 0%, transparent 70%)' }}
      />

      {/* Watermark logo in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none opacity-[0.04]">
        <img src={logo} alt="" className="w-full h-full object-contain" />
      </div>

      {/* ──────── Floating Gold Dust Particles ──────── */}
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: '#C8963E',
            opacity: p.opacity,
            animation: `particle-drift ${p.dur} ease-out ${p.delay} infinite`,
          }}
        />
      ))}

      {/* Rotating decorative ring */}
      <div className="absolute top-1/4 right-[8%] w-32 h-32 rounded-full pointer-events-none animate-spin-slow" style={{ border: '1px solid rgba(200,150,62,0.12)' }} />
      <div className="absolute bottom-1/4 left-[5%] w-20 h-20 rounded-full pointer-events-none animate-spin-slow" style={{ animationDirection: 'reverse', border: '1px solid rgba(200,150,62,0.12)' }} />

      {/* ──────── Content Grid ──────── */}
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        {/* LEFT: Text & CTAs (7 Cols) */}
        <div className="lg:col-span-7 text-left space-y-7">

          {/* Announcement Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full max-w-full animate-float" style={{ backgroundColor: 'rgba(200,150,62,0.08)', border: '1px solid rgba(200,150,62,0.25)' }}>
            <Sparkles className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#8A5A16' }} />
            <span className="text-[11px] sm:text-xs uppercase tracking-widest font-semibold truncate" style={{ color: '#8A5A16' }}>
              Handmade Grade 1+ English Willow Bats & Custom Jerseys 🇮🇳
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]" style={{ color: '#2C1810' }}>
            HANDMADE BATS &<br />
            <span className="shimmer-text uppercase">CUSTOM TEAM JERSEYS</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base font-normal leading-relaxed max-w-xl" style={{ color: '#5C4A3A' }}>
            Top Grade English & Kashmir Willow clefts, hand-pressed for big power hits (39mm – 42mm edges), and breathable custom cricket jerseys printed with your name and squad number.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <button
              onClick={onOpenCollection}
              className="px-6 py-3.5 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg flex items-center justify-center gap-2.5 cursor-pointer group gold-glow"
            >
              <Hammer className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              <span>Shop Bats</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onOpenJerseys}
              className="px-6 py-3.5 rounded-xl border transition-all text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2.5 cursor-pointer group"
              style={{ borderColor: '#C8963E', color: '#8A5A16', backgroundColor: 'transparent' }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(200,150,62,0.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <Shirt className="w-4 h-4" style={{ color: '#8A5A16' }} />
              <span>Shop Jerseys</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Trust Metric Stats */}
          <div className="grid grid-cols-3 gap-3 pt-6 text-center sm:text-left" style={{ borderTop: '1px solid #E8DFD3' }}>
            <div className="group cursor-default">
              <span className="text-xl sm:text-2xl font-bold block group-hover:scale-110 transition-transform" style={{ color: '#8A5A16' }}>Grade 1+</span>
              <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: '#9B8B7A' }}>English Willow</span>
            </div>
            <div className="group cursor-default">
              <span className="text-xl sm:text-2xl font-bold block group-hover:scale-110 transition-transform" style={{ color: '#8A5A16' }}>39-42mm</span>
              <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: '#9B8B7A' }}>Power Edges</span>
            </div>
            <div className="group cursor-default">
              <span className="text-xl sm:text-2xl font-bold block group-hover:scale-110 transition-transform" style={{ color: '#8A5A16' }}>Made in India</span>
              <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: '#9B8B7A' }}>Craftsmanship 🇮🇳</span>
            </div>
          </div>

          {/* Star Rating Social Proof */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-xs" style={{ color: '#9B8B7A' }}>
              <span className="font-semibold" style={{ color: '#2C1810' }}>4.9 / 5.0</span> — Rated by 500+ Indian & Global Batsmen
            </span>
          </div>
        </div>

        {/* RIGHT: Hero Showcase Card (5 Cols) */}
        <div className="lg:col-span-5 w-full">
          <div className="glass-panel rounded-2xl p-4 relative group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 animate-float-slow" style={{ border: '1px solid rgba(200,150,62,0.3)' }}>

            {/* Shimmer border effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
              style={{ background: 'linear-gradient(135deg, rgba(200,150,62,0.06) 0%, transparent 50%, rgba(200,150,62,0.04) 100%)' }}
            />

            <div className="relative h-72 sm:h-80 rounded-xl overflow-hidden" style={{ backgroundColor: '#F5F0E8' }}>
              <img
                src={batHeroReal}
                alt="Craftsman Ultimate Edition J S Wright English Willow Bat"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />

              {/* Top badge */}
              <span className="absolute top-3 left-3 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(200,150,62,0.4)', color: '#8A5A16' }}>
                J S Wright English Willow · Ultimate Edition
              </span>

              {/* Limited tag */}
              <span className="absolute top-3 right-3 bg-[#8A5A16] text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                Masterpiece Cleft
              </span>

              {/* Bottom info row */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest block font-semibold" style={{ color: '#9B8B7A' }}>J S Wright Grade 1+ Cleft</span>
                  {/* <span className="text-xs sm:text-sm font-bold" style={{ color: '#2C1810' }}>12-16 Straight Grains · 42mm Edges</span> */}
                </div>
                <div className="text-right">
                  {/* <span className="text-[10px] line-through block font-semibold" style={{ color: '#9B8B7A' }}>₹45,000</span> */}
                  {/* <span className="text-xl font-bold" style={{ color: '#8A5A16' }}>₹38,800</span> */}
                </div>
              </div>
            </div>

            {/* Quick Action Strip */}
            <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: '1px solid #E8DFD3' }}>
              <button
                onClick={onOpenCollection}
                className="text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
                style={{ color: '#5C4A3A' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#8A5A16'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#5C4A3A'}
              >
                View All Bats
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onOpenCollection}
                className="text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg gold-bg-gradient text-white hover:brightness-110 transition-all cursor-pointer"
              >
                Browse Collection →
              </button>
            </div>
          </div>

          {/* Feature pills below card */}
          <div className="flex flex-wrap gap-2 mt-4">
            {['Handmade in India 🇮🇳', 'Free Oiling & Knocking', 'Free Worldwide Shipping 🌍', '30-Day Guarantee'].map((feat) => (
              <span key={feat} className="text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full" style={{ backgroundColor: 'rgba(200,150,62,0.08)', border: '1px solid rgba(200,150,62,0.2)', color: '#8A5A16' }}>
                ✦ {feat}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
