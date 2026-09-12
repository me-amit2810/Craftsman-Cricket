import React, { useState, useEffect } from 'react';
import { Star, ShoppingBag, Check, Eye } from 'lucide-react';

const CATEGORIES = ['All', 'Cricket Bats', 'Cricket Jerseys'];
const WEIGHT_OPTIONS = ['2lb 7oz', '2lb 8oz', '2lb 9oz', '2lb 10oz', '2lb 11oz', '3lb 0oz'];
const HANDLE_OPTIONS = ['Short Handle (SH)', 'Long Handle (LH)', 'Semi-Oval Handle'];
const JERSEY_SIZES = ['S (38")', 'M (40")', 'L (42")', 'XL (44")', 'XXL (46")'];

export default function Collection({ onAddToCart, onOpenKnockingModal }) {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [addedItemIds, setAddedItemIds] = useState({});

  // Individual card state selections
  const [selectedWeights, setSelectedWeights] = useState({});
  const [selectedHandles, setSelectedHandles] = useState({});
  const [selectedJerseySizes, setSelectedJerseySizes] = useState({});
  const [includeKnocking, setIncludeKnocking] = useState({});

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/products');
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      } else {
        useFallbackProducts();
      }
    } catch (err) {
      console.warn('Backend API unavailable, using fallback products:', err);
      useFallbackProducts();
    } finally {
      setLoading(false);
    }
  };

  const useFallbackProducts = () => {
    setProducts([
      {
        id: 'prod-1',
        title: 'The Sovereign Grade 1+ English Willow',
        category: 'Cricket Bats',
        price: 24999,
        rating: 5.0,
        tag: 'Handmade in India 🇮🇳',
        description: 'Handcrafted from top Grade 1+ English Willow clefts. Ultra-focused sweet spot with clean grain structure.',
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
        specs: ['Grade 1+ English Willow', '39-42mm Edges', 'Semi-Oval Handle', 'Hand-rubbed finish']
      },
      {
        id: 'prod-2',
        title: 'The Atelier Reserve Edition Bat',
        category: 'Cricket Bats',
        price: 19999,
        rating: 4.9,
        tag: 'Best Seller 🇮🇳',
        description: 'Custom-pressed blade tailored for aggressive power hitters with light pickup.',
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
        specs: ['Grade 1 English Willow', 'Mid Sweet Spot', '38mm Edges', 'Octopus Grip']
      },
      {
        id: 'prod-jersey-1',
        title: 'Pro Match Performance Cricket Jersey',
        category: 'Cricket Jerseys',
        price: 2999,
        rating: 4.9,
        tag: 'Stitched in India 🇮🇳',
        description: 'Sublimated micro-mesh dry-fit team jersey with personalized player name & squad number print.',
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
        specs: ['Air-Mesh DryFit', 'Anti-Odor Poly', 'Custom Name & Number', 'Collar Options']
      },
      {
        id: 'prod-jersey-2',
        title: 'Retro International Match Edition Kit',
        category: 'Cricket Jerseys',
        price: 3499,
        rating: 5.0,
        tag: 'Classic Kit',
        description: 'Classic heritage retro striped match kit woven with moisture-wicking interlock fabric.',
        image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&q=80&w=800',
        specs: ['Retro Stripe Trim', 'Interlock Fabric', 'Custom Name Print', 'V-Neck Collar']
      },
      {
        id: 'prod-jersey-3',
        title: 'Craftsman Sublimated Team Kit (Set of 11)',
        category: 'Cricket Jerseys',
        price: 24999,
        rating: 5.0,
        tag: 'Team Pack (11 Shirts)',
        description: 'Full team pack of 11 customized sublimated match jerseys with individual player names, numbers, and sponsor logos.',
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
        specs: ['11 Full Team Jerseys', 'Custom Team Crest', 'Individual Sizes', 'Free Logo Printing']
      },
      {
        id: 'prod-3',
        title: 'Pro-Artisan Armor Batting Pads',
        category: 'Cricket Bats',
        price: 4999,
        rating: 4.9,
        tag: 'Protective Gear',
        description: 'High-density foam with reinforced instep and comfortable cushioned lining.',
        image: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&q=80&w=800',
        specs: ['Kevlar Reinforced', 'Leather Instep', 'Ultra-Lightweight', 'Airflow Mesh']
      }
    ]);
  };

  const handleAdd = (product) => {
    const batWeight = selectedWeights[product.id] || '2lb 9oz';
    const batHandle = selectedHandles[product.id] || 'Short Handle (SH)';
    const jSize = selectedJerseySizes[product.id] || 'L (42")';
    const isKnocked = includeKnocking[product.id] !== false;

    const customizedProduct = {
      ...product,
      specs: [
        ...(product.specs || []),
        ...(product.category === 'Cricket Bats' ? [`Selected Weight: ${batWeight}`, `Handle: ${batHandle}`, `Machine Knocked & Oiled: ${isKnocked ? 'Yes (FREE)' : 'No'}`] : []),
        ...(product.category === 'Cricket Jerseys' ? [`Selected Size: ${jSize}`] : [])
      ]
    };

    onAddToCart(customizedProduct);
    setAddedItemIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section id="collection" className="py-24 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#FDFBF7' }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#E8DFD3] pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold block mb-2" style={{ color: '#8A5A16' }}>
              Handmade in India 🇮🇳 • Curated Equipment & Jerseys
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold" style={{ color: '#2C1810' }}>
              BATS & CUSTOM JERSEYS CATALOG
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'gold-bg-gradient text-white font-bold shadow-md'
                    : 'bg-white text-[#5C4A3A] border border-[#E8DFD3] hover:border-[#C8963E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 rounded-2xl bg-white border border-[#E8DFD3] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E8DFD3] glass-panel-hover flex flex-col justify-between shadow-sm"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-[#F5F0E8]">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {product.tag && (
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 border border-[#C8963E]/40 text-[#8A5A16] shadow-sm">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#8A5A16' }}>
                          {product.category}
                        </span>
                        <div className="flex items-center gap-1 text-amber-600 text-xs font-semibold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span>{product.rating}</span>
                        </div>
                      </div>

                      <h3 className="font-serif-luxury text-xl font-bold mb-2 line-clamp-1" style={{ color: '#2C1810' }}>
                        {product.title}
                      </h3>

                      <p className="text-xs font-light line-clamp-2 leading-relaxed" style={{ color: '#5C4A3A' }}>
                        {product.description}
                      </p>
                    </div>

                    {/* Bat Options Controls */}
                    {product.category === 'Cricket Bats' && (
                      <div className="space-y-3 p-3 rounded-xl bg-[#F5F0E8] border border-[#E8DFD3] text-xs">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] uppercase block mb-1" style={{ color: '#5C4A3A' }}>Target Weight</label>
                            <select
                              value={selectedWeights[product.id] || '2lb 9oz'}
                              onChange={(e) => setSelectedWeights((prev) => ({ ...prev, [product.id]: e.target.value }))}
                              className="w-full bg-white text-[#2C1810] border border-[#E8DFD3] rounded-lg px-2 py-1.5 text-xs focus:border-[#C8963E] focus:outline-none"
                            >
                              {WEIGHT_OPTIONS.map((w) => (
                                <option key={w} value={w}>{w}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] uppercase block mb-1" style={{ color: '#5C4A3A' }}>Handle Cut</label>
                            <select
                              value={selectedHandles[product.id] || 'Short Handle (SH)'}
                              onChange={(e) => setSelectedHandles((prev) => ({ ...prev, [product.id]: e.target.value }))}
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
                              checked={includeKnocking[product.id] !== false}
                              onChange={(e) => setIncludeKnocking((prev) => ({ ...prev, [product.id]: e.target.checked }))}
                              className="rounded border-[#E8DFD3] text-[#C8963E] focus:ring-0"
                            />
                            <span>Free Machine Knocking & Oiling</span>
                          </label>
                          <button
                            type="button"
                            onClick={onOpenKnockingModal}
                            className="text-[10px] text-[#8A5A16] underline"
                          >
                            Info
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Jersey Options Controls */}
                    {product.category === 'Cricket Jerseys' && (
                      <div className="space-y-3 p-3 rounded-xl bg-[#F5F0E8] border border-[#E8DFD3] text-xs">
                        <div>
                          <label className="text-[10px] uppercase block mb-1" style={{ color: '#5C4A3A' }}>Select Size</label>
                          <select
                            value={selectedJerseySizes[product.id] || 'L (42")'}
                            onChange={(e) => setSelectedJerseySizes((prev) => ({ ...prev, [product.id]: e.target.value }))}
                            className="w-full bg-white text-[#2C1810] border border-[#E8DFD3] rounded-lg px-2 py-1.5 text-xs focus:border-[#C8963E] focus:outline-none"
                          >
                            {JERSEY_SIZES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                        <p className="text-[10px] italic" style={{ color: '#5C4A3A' }}>
                          Custom player name and squad number printing can be added in the Atelier Studio.
                        </p>
                      </div>
                    )}

                  </div>
                </div>

                {/* Footer Price & Add Button */}
                <div className="p-6 pt-0 border-t border-[#E8DFD3] flex items-center justify-between mt-4">
                  <div>
                    <span className="text-[10px] uppercase block" style={{ color: '#9B8B7A' }}>Price</span>
                    <span className="font-serif-luxury text-2xl font-bold" style={{ color: '#2C1810' }}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(product)}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                      addedItemIds[product.id]
                        ? 'bg-emerald-600 text-white'
                        : 'gold-bg-gradient text-white hover:brightness-110 shadow-md'
                    }`}
                  >
                    {addedItemIds[product.id] ? (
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
        )}
      </div>
    </section>
  );
}
