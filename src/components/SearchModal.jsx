import React, { useState } from 'react';
import { Search, X, Star, ArrowRight } from 'lucide-react';

const SEARCH_CATALOG = [
  {
    id: 'bat-1',
    title: 'The Sovereign Grade 1+ English Willow',
    category: 'English Willow Bat',
    price: 24999,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bat-2',
    title: 'The Atelier Reserve Edition Bat',
    category: 'English Willow Bat',
    price: 19999,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'jersey-1',
    title: 'Match-Day Pro Jersey (Obsidian Gold)',
    category: 'Custom Jersey',
    price: 2999,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'jersey-2',
    title: 'Classic Heritage Polo Jersey',
    category: 'Custom Jersey',
    price: 2499,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'acc-1',
    title: 'Pro Artisan Leather Bat Mallet',
    category: 'Maintenance Gear',
    price: 1499,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'acc-2',
    title: 'Raw Linseed Oil & Polishing Cloth Kit',
    category: 'Bat Care Kit',
    price: 999,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800'
  }
];

export default function SearchModal({ isOpen, onClose, onSelectProduct, onNavigate }) {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const filteredProducts = query.trim() === ''
    ? SEARCH_CATALOG
    : SEARCH_CATALOG.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white border border-[#E8DFD3] rounded-2xl p-6 shadow-2xl space-y-6 text-[#2C1810]">
        
        {/* Search Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD3]">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-5 h-5 text-[#8A5A16]" />
            <input
              type="text"
              placeholder="Search bats, jerseys, accessories, cleft grades..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full bg-transparent text-[#2C1810] placeholder-[#9B8B7A] text-sm focus:outline-none font-outfit"
            />
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5F0E8] text-[#5C4A3A] hover:text-[#2C1810] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
          <span className="text-[#9B8B7A] font-semibold">Popular:</span>
          {['Grade 1+ Willow', 'Custom Jersey', 'Knocking Service', 'Bat Care Kit'].map((term) => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="px-3 py-1 rounded-full bg-[#FDFBF7] border border-[#E8DFD3] hover:border-[#C8963E] text-[#5C4A3A] hover:text-[#8A5A16] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto space-y-3 pr-1">
          {filteredProducts.length === 0 ? (
            <div className="py-8 text-center text-[#9B8B7A] text-sm">
              No products matching "{query}"
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="flex items-center gap-4 p-3 rounded-xl bg-[#FDFBF7] border border-[#E8DFD3] hover:border-[#C8963E] hover:bg-[#F5F0E8] transition-all cursor-pointer group"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-14 h-14 rounded-lg object-cover border border-[#E8DFD3] group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase tracking-wider font-semibold block" style={{ color: '#8A5A16' }}>
                    {product.category}
                  </span>
                  <h4 className="text-sm font-semibold truncate group-hover:text-[#8A5A16] transition-colors" style={{ color: '#2C1810' }}>
                    {product.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-serif-luxury font-bold" style={{ color: '#5C4A3A' }}>
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded flex items-center gap-1 font-semibold">
                      <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                      {product.rating}
                    </span>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-[#F5F0E8] text-[#8A5A16] group-hover:bg-[#C8963E] group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
