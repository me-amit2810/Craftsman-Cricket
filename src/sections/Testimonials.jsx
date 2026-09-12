import React from 'react';
import { Star, Quote, TreePine, CheckCircle2 } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Marcus Vance',
    role: 'County First XI Player',
    rating: 5,
    text: 'The pickup on my 2lb 9oz Sovereign bat is unbelievable. The grain structure is laser straight, and the ping off the mid sweet spot is unmatched in modern equipment.'
  },
  {
    name: 'Aarav Sharma',
    role: 'Premier League Top Scorer',
    rating: 5,
    text: 'I ordered a custom low sweet spot bat for slow pitches. Craftsman shaped it to perfection. The custom laser engraving adds that personal touch of class.'
  },
  {
    name: 'David Reynolds',
    role: 'Club Captain & Coach',
    rating: 5,
    text: 'Hands down the finest bat maker I have worked with. The personal fitting session consultation gave me confidence in my gear for the entire season.'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#FDFBF7' }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold block mb-2" style={{ color: '#8A5A16' }}>
            Endorsed by Players
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold mb-4" style={{ color: '#2C1810' }}>
            REVIEWS & <span className="gold-text-gradient">INITIATIVES</span>
          </h2>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {REVIEWS.map((r, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-[#E8DFD3] glass-panel-hover flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(r.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#C8963E]/30" />
                </div>
                <p className="text-xs sm:text-sm font-light leading-relaxed mb-6 italic" style={{ color: '#5C4A3A' }}>
                  "{r.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8DFD3] flex items-center justify-between">
                <div>
                  <h3 className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>{r.name}</h3>
                  <span className="text-[10px] uppercase tracking-wider block" style={{ color: '#9B8B7A' }}>{r.role}</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-700 text-[10px] uppercase font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sustainability Initiative */}
        <div className="bg-white rounded-2xl p-8 border border-[#C8963E]/30 shadow-md flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center flex-shrink-0">
            <TreePine className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-serif-luxury text-lg font-bold mb-1" style={{ color: '#2C1810' }}>
              Craftsman 1-for-1 Willow Replanting Pledge
            </h4>
            <p className="text-xs font-light leading-relaxed" style={{ color: '#5C4A3A' }}>
              For every bespoke cricket bat crafted in our atelier, we plant 2 English Willow trees (*Salix alba var. caerulea*) in partnership with sustainable forestry reserves in England to preserve English Willow for future generations.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
