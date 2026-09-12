import React from 'react';
import { X, ShieldCheck, Check, Hammer, Droplets, Shield } from 'lucide-react';

export default function KnockingServiceModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const STEPS = [
    {
      icon: Droplets,
      title: 'Stage 1: Raw Linseed Oil Treatment',
      desc: 'Two light coats of raw English Linseed Oil are hand-rubbed into the willow face and edges 48 hours prior to knocking to retain internal moisture.'
    },
    {
      icon: Hammer,
      title: 'Stage 2: 10,000-Stroke Machine Mallet Knocking',
      desc: 'Automated pneumatic hardwood mallet strikes compress soft outer wood fibers across toe, edges, and sweet spot profile, preventing early seam cracking.'
    },
    {
      icon: Shield,
      title: 'Stage 3: Extrotec Toe Sheet & Edge Armor',
      desc: 'A heavy-duty clear anti-scuff sheet and rubberized toe guard are fitted to seal out damp pitch moisture.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white max-w-xl w-full rounded-2xl p-6 border border-[#E8DFD3] shadow-2xl relative text-[#2C1810]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#5C4A3A] hover:text-[#2C1810] p-1.5 rounded-full hover:bg-[#F5F0E8]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#E8DFD3]">
          <div className="p-3 rounded-xl gold-bg-gradient text-white shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold block" style={{ color: '#8A5A16' }}>
              Complementary Artisan Service
            </span>
            <h3 className="font-serif-luxury text-xl font-bold" style={{ color: '#2C1810' }}>
              FREE MACHINE KNOCKING & OILING SERVICE
            </h3>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-4 mb-6">
          {STEPS.map((s, i) => {
            const IconComp = s.icon;
            return (
              <div key={i} className="p-4 rounded-xl bg-[#FDFBF7] border border-[#E8DFD3] flex gap-4 items-start shadow-xs">
                <div className="p-2.5 rounded-lg bg-[#F5F0E8] text-[#8A5A16] border border-[#E8DFD3] flex-shrink-0">
                  <IconComp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif-luxury font-bold text-sm mb-1" style={{ color: '#2C1810' }}>{s.title}</h4>
                  <p className="text-xs font-light leading-relaxed" style={{ color: '#5C4A3A' }}>{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-3 mb-6">
          <Check className="w-5 h-5 flex-shrink-0 text-emerald-600" />
          <span>Included FREE with every English Willow bat ordered at Craftsman. Your blade is 100% match-ready out of the box!</span>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3.5 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider shadow-lg gold-glow cursor-pointer"
        >
          Got It - Match Ready Guarantee
        </button>

      </div>
    </div>
  );
}
