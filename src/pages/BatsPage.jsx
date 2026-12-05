import React, { useState } from 'react';
import { Star, ShoppingBag, Check, Eye, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { BATS_CATALOG, JS_WRIGHT_ENGLISH_WILLOW_PRICES, KASHMIR_WILLOW_PRICES } from '../data/batsCatalog';

const WEIGHT_OPTIONS = ['2lb 7oz', '2lb 8oz', '2lb 9oz', '2lb 10oz', '2lb 11oz', '3lb 0oz'];
const HANDLE_OPTIONS = ['Short Handle (SH)', 'Long Handle (LH)', 'Semi-Oval Handle'];

export default function BatsPage({ onAddToCart, onOpenKnockingModal, onOpenQuickView, onOpenManufacturerModal }) {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedWeights, setSelectedWeights] = useState({});
  const [selectedHandles, setSelectedHandles] = useState({});
  const [includeKnocking, setIncludeKnocking] = useState({});
  const [addedItemIds, setAddedItemIds] = useState({});
  const [wishlist, setWishlist] = useState({});

  const handleAdd = (bat) => {
    const batWeight = selectedWeights[bat.id] || '2lb 9oz';
    const batHandle = selectedHandles[bat.id] || 'Short Handle (SH)';
    const isKnocked = includeKnocking[bat.id] !== false;

    const customizedBat = {
      ...bat,
      specs: [
        ...(bat.specs || []),
        `Selected Weight: ${batWeight}`,
        `Handle: ${batHandle}`,
        `Machine Knocked & Oiled: ${isKnocked ? 'Yes (FREE)' : 'No'}`
      ]
    };

    onAddToCart(customizedBat);
    setAddedItemIds((prev) => ({ ...prev, [bat.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [bat.id]: false }));
    }, 1500);
  };

  const filteredBats = activeTab === 'All'
    ? BATS_CATALOG
    : BATS_CATALOG.filter((b) => b.category === activeTab);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8" style={{ backgroundColor: '#FDFBF7' }}>
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-[#E8DFD3] gap-4">
        <div className="flex items-center gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold block mb-1" style={{ color: '#8A5A16' }}>
              Handmade in India 🇮🇳
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold" style={{ color: '#2C1810' }}>
              CRICKET BATS COLLECTION
            </h1>
          </div>

          <button
            onClick={() => onOpenManufacturerModal && onOpenManufacturerModal('bat')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider shadow-md hover:brightness-110 transition-all cursor-pointer gold-glow"
          >
            <span>Design Custom Bat</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['All', 'English Willow', 'Kashmir Willow'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs uppercase font-bold tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab
                  ? 'gold-bg-gradient text-white shadow-md'
                  : 'bg-white text-[#5C4A3A] border border-[#E8DFD3] hover:bg-[#F5F0E8]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Official Craftsman Price List Banner */}
      <div className="bg-amber-50/70 border border-[#C8963E]/30 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-[#8A5A16]">
            <Sparkles className="w-4 h-4" />
            <h3 className="font-serif-luxury text-sm font-bold uppercase tracking-wider">Official Craftsman Cricket Price Catalog</h3>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#8A5A16] bg-[#C8963E]/15 px-3 py-1 rounded-full border border-[#C8963E]/30">
            J S Wright Willow & Kashmir Willow
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          
          {/* J S Wright English Willow Price Table */}
          <div className="bg-white rounded-xl p-4 border border-[#E8DFD3] space-y-2">
            <h4 className="font-bold uppercase tracking-wider text-[#2C1810] border-b border-[#E8DFD3] pb-2 flex items-center justify-between">
              <span>J S Wright English Willow</span>
              <span className="text-[10px] text-[#8A5A16] font-normal">Prices in ₹ INR</span>
            </h4>
            {JS_WRIGHT_ENGLISH_WILLOW_PRICES.map((item) => (
              <div key={item.edition} className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#2C1810]">{item.edition}</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-[#F5F0E8] text-[#8A5A16] font-medium">{item.grains}</span>
                </div>
                <span className="font-bold text-[#8A5A16] font-mono text-sm">₹{item.price.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          {/* Kashmir Willow Price Table */}
          <div className="bg-white rounded-xl p-4 border border-[#E8DFD3] space-y-2">
            <h4 className="font-bold uppercase tracking-wider text-[#2C1810] border-b border-[#E8DFD3] pb-2 flex items-center justify-between">
              <span>Kashmir Willow Price List</span>
              <span className="text-[10px] text-[#8A5A16] font-normal">Prices in ₹ INR</span>
            </h4>
            {KASHMIR_WILLOW_PRICES.map((item) => (
              <div key={item.edition} className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#2C1810]">{item.edition}</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-[#F5F0E8] text-[#8A5A16] font-medium">{item.grains}</span>
                </div>
                <span className="font-bold text-[#8A5A16] font-mono text-sm">₹{item.price.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Responsive Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBats.map((bat) => (
          <div key={bat.id} className="bg-white rounded-2xl p-5 border border-[#E8DFD3] glass-panel-hover flex flex-col justify-between group shadow-sm">
            <div className="space-y-4">
              <div className="relative h-60 rounded-xl overflow-hidden bg-[#F5F0E8] cursor-pointer" onClick={() => onOpenQuickView && onOpenQuickView(bat)}>
                <img src={bat.image} alt={bat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                
                {bat.tag && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-white/90 border border-[#C8963E]/40 text-[#8A5A16] shadow-sm">
                    {bat.tag}
                  </span>
                )}

                {/* Stock Tag */}
                {bat.stockText && (
                  <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-white/90 text-emerald-700 border border-emerald-300">
                    {bat.stockText}
                  </span>
                )}

                {/* Wishlist Heart */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setWishlist((prev) => ({ ...prev, [bat.id]: !prev[bat.id] }));
                  }}
                  className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                    wishlist[bat.id] ? 'bg-red-50 text-red-500 border border-red-200' : 'bg-white/80 text-[#5C4A3A] border border-[#E8DFD3]'
                  }`}
                  title="Add to Wishlist"
                >
                  <Heart className={`w-3.5 h-3.5 ${wishlist[bat.id] ? 'fill-current' : ''}`} />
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
                  <span className="uppercase font-bold tracking-wider" style={{ color: '#8A5A16' }}>{bat.category}</span>
                  <div className="flex items-center gap-1 font-bold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{bat.rating}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-1.5 line-clamp-1" style={{ color: '#2C1810' }}>{bat.title}</h3>
                <p className="text-xs font-normal mb-3 leading-relaxed line-clamp-2" style={{ color: '#5C4A3A' }}>{bat.description}</p>
              </div>

              {/* Bat Options Controls */}
              <div className="space-y-2.5 p-3 rounded-xl bg-[#F5F0E8] border border-[#E8DFD3] text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-semibold block mb-1" style={{ color: '#5C4A3A' }}>Target Weight</label>
                    <select
                      value={selectedWeights[bat.id] || '2lb 9oz'}
                      onChange={(e) => setSelectedWeights((prev) => ({ ...prev, [bat.id]: e.target.value }))}
                      className="w-full bg-white text-[#2C1810] border border-[#E8DFD3] rounded-lg px-2 py-1.5 text-xs focus:border-[#C8963E] focus:outline-none"
                    >
                      {WEIGHT_OPTIONS.map((w) => (
                        <option key={w} value={w}>{w}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-semibold block mb-1" style={{ color: '#5C4A3A' }}>Handle Cut</label>
                    <select
                      value={selectedHandles[bat.id] || 'Short Handle (SH)'}
                      onChange={(e) => setSelectedHandles((prev) => ({ ...prev, [bat.id]: e.target.value }))}
                      className="w-full bg-white text-[#2C1810] border border-[#E8DFD3] rounded-lg px-2 py-1.5 text-xs focus:border-[#C8963E] focus:outline-none"
                    >
                      {HANDLE_OPTIONS.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E8DFD3]">
                  <label className="flex items-center gap-2 cursor-pointer text-[11px]" style={{ color: '#5C4A3A' }}>
                    <input
                      type="checkbox"
                      checked={includeKnocking[bat.id] !== false}
                      onChange={(e) => setIncludeKnocking((prev) => ({ ...prev, [bat.id]: e.target.checked }))}
                      className="rounded border-[#E8DFD3] text-[#8A5A16] focus:ring-0"
                    />
                    <span>Free Machine Knocking</span>
                  </label>
                  <button
                    type="button"
                    onClick={onOpenKnockingModal}
                    className="text-[10px] underline font-semibold"
                    style={{ color: '#8A5A16' }}
                  >
                    Info
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Price & Action */}
            <div className="pt-4 border-t border-[#E8DFD3] flex items-center justify-between mt-4">
              <span className="text-xl font-bold" style={{ color: '#8A5A16' }}>₹{bat.price.toLocaleString('en-IN')}</span>
              <button
                onClick={() => handleAdd(bat)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                  addedItemIds[bat.id]
                    ? 'bg-emerald-600 text-white'
                    : 'gold-bg-gradient text-white hover:brightness-110 shadow-md'
                }`}
              >
                {addedItemIds[bat.id] ? (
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
