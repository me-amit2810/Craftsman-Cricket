import React from 'react';
import { Award, Hammer, Shield, Feather, Sparkles } from 'lucide-react';

const CRAFT_STEPS = [
  {
    num: '01',
    title: 'Cleft Selection & Seasoning',
    desc: 'Only 1 in every 200 clefts of Grade 1+ English Willow is selected. Air-dried naturally for 12 months to preserve structural elasticity.'
  },
  {
    num: '02',
    title: 'Precision Mechanical Pressing',
    desc: 'Individually calibrated roller pressing compresses wood fibers to achieve maximum rebound coefficient without deadening the blade.'
  },
  {
    num: '03',
    title: 'Master Hand Bowing & Shaping',
    desc: 'Master woodcarvers use traditional draw-knives and wooden spokeshaves to sculpt the back spine and concentration of power.'
  },
  {
    num: '04',
    title: 'Dynamic Weight & Balance Tuning',
    desc: 'Each handle is bound with multi-piece Sarawak cane and rubber inserts, hand-sculpted for a featherlight pickup.'
  }
];

export default function Heritage() {
  return (
    <section id="heritage" className="py-24 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#F5F0E8' }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold block mb-2" style={{ color: '#8A5A16' }}>
            Centuries of Artisanal Precision
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold mb-4" style={{ color: '#2C1810' }}>
            OUR <span className="gold-text-gradient">HERITAGE & CRAFT</span>
          </h2>
          <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#5C4A3A' }}>
            We reject mass production. Every Craftsman blade is crafted by hand using traditional hand tools, honoring centuries of English bat-making tradition.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {CRAFT_STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-2xl p-6 border border-[#E8DFD3] glass-panel-hover flex flex-col justify-between shadow-sm hover:shadow-md"
            >
              <div>
                <span className="font-serif-luxury text-4xl font-black block mb-4" style={{ color: 'rgba(200,150,62,0.35)' }}>
                  {step.num}
                </span>
                <h3 className="font-serif-luxury text-lg font-bold mb-2" style={{ color: '#2C1810' }}>
                  {step.title}
                </h3>
                <p className="text-xs font-light leading-relaxed" style={{ color: '#5C4A3A' }}>
                  {step.desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E8DFD3] flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest" style={{ color: '#8A5A16' }}>
                <Sparkles className="w-3.5 h-3.5" />
                Artisan Handcraft
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="bg-white rounded-2xl p-8 border border-[#C8963E]/30 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full gold-bg-gradient text-white flex items-center justify-center flex-shrink-0 shadow-md">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-luxury text-lg font-bold" style={{ color: '#2C1810' }}>
                The Craftsman 12-Month Structural Guarantee
              </h4>
              <p className="text-xs font-light mt-0.5" style={{ color: '#5C4A3A' }}>
                Every custom bat comes with a lifetime handle warranty and 12-month toe and shoulder structural protection.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl border border-[#C8963E] text-[#8A5A16] hover:bg-[#C8963E]/10 font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all"
          >
            Learn More
          </a>
        </div>

      </div>
    </section>
  );
}
