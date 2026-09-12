import React from 'react';
import Heritage from '../sections/Heritage';
import Testimonials from '../sections/Testimonials';
import { Award } from 'lucide-react';
import logo from '../assets/logo.png';

export default function AboutPage() {
  return (
    <div className="py-12 space-y-16" style={{ backgroundColor: '#FDFBF7' }}>
      
      {/* Top Banner */}
      <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <img src={logo} alt="Craftsman Cricket Logo" className="w-16 h-16 object-contain mx-auto mb-2" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E8DFD3] shadow-sm mb-2">
          <Award className="w-4 h-4 text-[#8A5A16]" />
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8A5A16]">
            Uncompromising Excellence Since 1994
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold" style={{ color: '#2C1810' }}>
          ABOUT CRAFTSMAN ATELIER
        </h1>
        <p className="font-light leading-relaxed text-sm sm:text-base max-w-2xl mx-auto" style={{ color: '#5C4A3A' }}>
          We reject mass production. Every Craftsman cricket bat is hand-carved from unbleached Grade 1+ English Willow, individually pressed and dynamically balanced for players who treat their gear as an extension of themselves.
        </p>
      </div>

      <Heritage />

      <Testimonials />

    </div>
  );
}
