import React, { useState } from 'react';
import { Star, ShoppingBag, Check, Shirt, Eye, Heart } from 'lucide-react';

const JERSEYS_CATALOG = [
  {
    id: 'jersey-1',
    title: 'Pro Match Performance Cricket Jersey',
    category: 'Match Jerseys',
    price: 2999,
    oldPrice: 3999,
    rating: 4.9,
    tag: 'Stitched in India 🇮🇳',
    stockText: 'In Stock',
    description: 'Breathable dry-fit match jersey made for long days on the field. Add your name and squad number.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
    specs: ['Air-Mesh DryFit Fabric', 'Anti-Odor & Sweat Wicking', 'Custom Name & Number', 'Choice of Collar Cuts']
  },
  {
    id: 'jersey-2',
    title: 'Retro International Match Edition Kit',
    category: 'Retro Kits',
    price: 3499,
    oldPrice: 4499,
    rating: 5.0,
    tag: 'Classic Edition 🇮🇳',
    stockText: 'In Stock',
    description: 'Classic heritage retro striped match kit woven with premium moisture-wicking soft fabric.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&q=80&w=800',
    specs: ['Retro Stripe Trim', 'Soft Hydro-Lite Fabric', 'Custom Name Print', 'Comfortable V-Neck Collar']
  },
  {
    id: 'jersey-3',
    title: 'Craftsman Sublimated Team Kit (Pack of 11)',
    category: 'Team Packs',
    price: 24999,
    oldPrice: 32999,
    rating: 5.0,
    tag: 'Full Team Pack (11 Shirts)',
    stockText: 'Special Order',
    description: 'Full team pack of 11 custom match jerseys with individual player names, numbers, and team logo.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
    specs: ['11 Full Team Jerseys', 'Free Team Logo Printing', 'Individual Player Sizes', 'Sponsor Logo Placement']
  }
];

const JERSEY_SIZES = ['S (38")', 'M (40")', 'L (42")', 'XL (44")', 'XXL (46")', '3XL (48")'];

export default function JerseysPage({ onAddToCart, onNavigate, onOpenQuickView }) {
  const [selectedSizes, setSelectedSizes] = useState({});
  const [addedItemIds, setAddedItemIds] = useState({});
  const [wishlist, setWishlist] = useState({});

  const handleAdd = (jersey) => {
    const jSize = selectedSizes[jersey.id] || 'L (42")';

    const customizedJersey = {
      ...jersey,
      specs: [
        ...(jersey.specs || []),
        `Selected Size: ${jSize}`
      ]
    };

    onAddToCart(customizedJersey);
    setAddedItemIds((prev) => ({ ...prev, [jersey.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [jersey.id]: false }));
    }, 1500);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12" style={{ backgroundColor: '#FDFBF7' }}>
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 border-b border-[#E8DFD3] gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] font-semibold block mb-1" style={{ color: '#8A5A16' }}>
            Handmade in India 🇮🇳 • Custom Team Uniforms
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold" style={{ color: '#2C1810' }}>
            CUSTOM CRICKET JERSEYS
          </h1>
          <p className="text-sm font-light mt-2 max-w-2xl" style={{ color: '#5C4A3A' }}>
            Pro match dry-fit cricket jerseys built for comfort and durability. Add your name, number, collar style, and team colors easily.
          </p>
        </div>

        <button
          onClick={() => onNavigate('atelier')}
          className="px-6 py-3 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md gold-glow"
        >
          <Shirt className="w-4 h-4" />
          <span>Design Custom Jersey</span>
        </button>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {JERSEYS_CATALOG.map((j) => (
          <div key={j.id} className="bg-white rounded-2xl p-6 border border-[#E8DFD3] glass-panel-hover flex flex-col justify-between group shadow-sm">
            <div className="space-y-4">
              <div className="relative h-64 rounded-xl overflow-hidden bg-[#F5F0E8] cursor-pointer" onClick={() => onOpenQuickView && onOpenQuickView(j)}>
                <img src={j.image} alt={j.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-white/90 border border-[#C8963E]/40 text-[#8A5A16] shadow-sm">
                  {j.tag}
                </span>

                {/* Wishlist Heart */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setWishlist((prev) => ({ ...prev, [j.id]: !prev[j.id] }));
                  }}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                    wishlist[j.id] ? 'bg-red-50 text-red-500 border border-red-200' : 'bg-white/80 text-[#5C4A3A] border border-[#E8DFD3]'
                  }`}
                  title="Add to Wishlist"
                >
                  <Heart className={`w-3.5 h-3.5 ${wishlist[j.id] ? 'fill-current' : ''}`} />
                </button>

                {/* Quick View Hover Overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-xl gold-bg-gradient text-white text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Eye className="w-4 h-4" />
                    Quick View
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="uppercase font-bold tracking-wider" style={{ color: '#8A5A16' }}>{j.category}</span>
                  <div className="flex items-center gap-1 text-amber-600 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{j.rating}</span>
                  </div>
                </div>

                <h3 className="font-serif-luxury text-xl font-bold mb-2" style={{ color: '#2C1810' }}>{j.title}</h3>
                <p className="text-xs font-light mb-4 leading-relaxed" style={{ color: '#5C4A3A' }}>{j.description}</p>
              </div>

              {/* Jersey Size Controls */}
              <div className="p-3 rounded-xl bg-[#F5F0E8] border border-[#E8DFD3] text-xs space-y-2">
                <label className="text-[10px] uppercase font-semibold block" style={{ color: '#5C4A3A' }}>Select Chest Size</label>
                <select
                  value={selectedSizes[j.id] || 'L (42")'}
                  onChange={(e) => setSelectedSizes((prev) => ({ ...prev, [j.id]: e.target.value }))}
                  className="w-full bg-white text-[#2C1810] border border-[#E8DFD3] rounded-lg px-3 py-2 text-xs focus:border-[#C8963E] focus:outline-none"
                >
                  {JERSEY_SIZES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Footer Price & Action */}
            <div className="pt-4 border-t border-[#E8DFD3] flex items-center justify-between mt-4">
              <span className="font-serif-luxury text-2xl font-bold" style={{ color: '#2C1810' }}>₹{j.price.toLocaleString('en-IN')}</span>
              <button
                onClick={() => handleAdd(j)}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  addedItemIds[j.id]
                    ? 'bg-emerald-600 text-white'
                    : 'gold-bg-gradient text-white hover:brightness-110 shadow-md'
                }`}
              >
                {addedItemIds[j.id] ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
