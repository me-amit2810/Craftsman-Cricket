import React, { useState } from 'react';
import Hero from '../sections/Hero';
import Heritage from '../sections/Heritage';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';
import { Hammer, Shirt, ArrowRight, ShieldCheck, Star, Truck, RefreshCw, Award, Eye, Heart, Sparkles, ShoppingBag, Check } from 'lucide-react';

const LANDING_BATS_CATALOG = [
  {
    id: 'prod-1',
    title: 'The Sovereign Grade 1+ English Willow',
    category: 'English Willow',
    price: 24999,
    oldPrice: 29999,
    rating: 5.0,
    reviewsCount: 42,
    tag: 'Masterpiece',
    stockText: 'Only 2 Left',
    description: 'Handcrafted in India from top Grade 1+ English Willow. 12 straight parallel grains, 40mm power edges for big hits.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
    specs: ['Grade 1+ English Willow', '40mm Edges', 'Semi-Oval Handle', 'Hand-rubbed finish']
  },
  {
    id: 'prod-2',
    title: 'The Atelier Reserve Edition Bat',
    category: 'English Willow',
    price: 19999,
    oldPrice: 24999,
    rating: 4.9,
    reviewsCount: 38,
    tag: 'Best Seller',
    stockText: 'In Stock',
    description: 'Custom-pressed Grade 1 English Willow blade for easy pickup and fast shot execution.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
    specs: ['Grade 1 English Willow', 'Mid Sweet Spot', '38mm Edges', 'Octopus Grip']
  },
  {
    id: 'prod-3',
    title: 'Monarch Players Reserve Cleft (1/50)',
    category: 'Limited Edition',
    price: 29999,
    oldPrice: 34999,
    rating: 5.0,
    reviewsCount: 19,
    tag: 'Limited Edition',
    stockText: 'Only 1 Left',
    description: 'Hand-numbered collector blade with 14+ straight grains and laser-engraved details.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
    specs: ['Grade 1+ Limited Cleft', '14+ Grains', 'Laser Engraved', 'Collector Vault Case']
  },
  {
    id: 'prod-4',
    title: 'Pro-Artisan Grade 2 Willow Bat',
    category: 'English Willow',
    price: 14999,
    oldPrice: 17999,
    rating: 4.8,
    reviewsCount: 54,
    tag: 'Pro Choice',
    stockText: 'In Stock',
    description: 'Grade 2 English Willow cleft with wide sweet spot made for match-winning strokes.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
    specs: ['Grade 2 English Willow', 'Low Sweet Spot', '39mm Edges', 'Round Handle']
  },
  {
    id: 'prod-5',
    title: 'Vanguard Power T20 Special Bat',
    category: 'English Willow',
    price: 16999,
    oldPrice: 19999,
    rating: 4.9,
    reviewsCount: 27,
    tag: 'T20 Monster',
    stockText: 'In Stock',
    description: 'Low sweet spot power profile built for boundary hitting on bouncy & matting pitches.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
    specs: ['Low Sweet Spot', 'Massive Toe Swell', '41mm Edges', 'Singapore Cane Handle']
  },
  {
    id: 'prod-6',
    title: 'Crown Kashmir Willow Seasoned Bat',
    category: 'Kashmir Willow',
    price: 8999,
    oldPrice: 10999,
    rating: 4.7,
    reviewsCount: 88,
    tag: 'Kashmir Premium',
    stockText: 'In Stock',
    description: 'Air-dried Kashmir Willow bat with rubber toe guard, perfect for leather ball club matches.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
    specs: ['Kashmir Willow Cleft', 'Singapore Cane Handle', 'Toe Guard Protection', 'Full Spine Profile']
  }
];

export default function HomePage({ onNavigate, onAddToCart, onOpenKnockingModal, onOpenQuickView, onShowToast }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [addedItemIds, setAddedItemIds] = useState({});
  const [wishlist, setWishlist] = useState({});

  const handleQuickAdd = (e, bat) => {
    e.stopPropagation();
    onAddToCart({
      ...bat,
      specs: [...(bat.specs || []), 'Selected Weight: 2lb 9oz', 'Machine Knocked & Oiled: Yes']
    });
    setAddedItemIds((prev) => ({ ...prev, [bat.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [bat.id]: false }));
    }, 1500);
  };

  const filteredBats = activeFilter === 'All'
    ? LANDING_BATS_CATALOG
    : LANDING_BATS_CATALOG.filter((b) => b.category === activeFilter);

  return (
    <div className="space-y-16">

      {/* Main Hero */}
      <Hero
        onOpenAtelier={() => onNavigate('atelier')}
        onOpenCollection={() => onNavigate('bats')}
        onOpenKnockingModal={onOpenKnockingModal}
      />

      {/* E-Commerce Guarantee Trust Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center" style={{ border: '1px solid rgba(200,150,62,0.2)' }}>
          <div className="flex flex-col items-center gap-2 p-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(200,150,62,0.08)', color: '#8A5A16', border: '1px solid rgba(200,150,62,0.25)' }}>
              <Truck className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold tracking-wider" style={{ color: '#2C1810' }}>Free Fast Shipping</h4>
            <p className="text-[11px]" style={{ color: '#9B8B7A' }}>Across India on orders above ₹1,999</p>
          </div>

          <div className="flex flex-col items-center gap-2 p-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(200,150,62,0.08)', color: '#8A5A16', border: '1px solid rgba(200,150,62,0.25)' }}>
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold tracking-wider" style={{ color: '#2C1810' }}>Handmade in India 🇮🇳</h4>
            <p className="text-[11px]" style={{ color: '#9B8B7A' }}>100% Genuine English & Kashmir Willow</p>
          </div>

          <div className="flex flex-col items-center gap-2 p-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(200,150,62,0.08)', color: '#8A5A16', border: '1px solid rgba(200,150,62,0.25)' }}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold tracking-wider" style={{ color: '#2C1810' }}>Free Knocking & Oiling</h4>
            <p className="text-[11px]" style={{ color: '#9B8B7A' }}>Ready for match play out of box</p>
          </div>

          <div className="flex flex-col items-center gap-2 p-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(200,150,62,0.08)', color: '#8A5A16', border: '1px solid rgba(200,150,62,0.25)' }}>
              <RefreshCw className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold tracking-wider" style={{ color: '#2C1810' }}>30-Day Returns</h4>
            <p className="text-[11px]" style={{ color: '#9B8B7A' }}>Easy hassle-free returns</p>
          </div>
        </div>
      </section>

      {/* Featured Cricket Bats Collection Grid on Landing Page */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">

        {/* Section Header with Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 gap-4" style={{ borderBottom: '1px solid #E8DFD3' }}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4" style={{ color: '#C8963E' }} />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold" style={{ color: '#C8963E' }}>
                Handcrafted Masterpiece Collection
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold" style={{ color: '#2C1810' }}>
              FEATURED CRICKET BATS
            </h2>
            <p className="text-xs sm:text-sm font-light mt-1" style={{ color: '#9B8B7A' }}>
              Hand-selected Grade 1+ English Willow clefts pressed for optimal power and lightweight balance.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {['All', 'English Willow', 'Limited Edition', 'Kashmir Willow'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs uppercase font-bold tracking-wider whitespace-nowrap transition-all cursor-pointer ${activeFilter === filter
                  ? 'gold-bg-gradient text-white shadow-md'
                  : ''
                  }`}
                style={activeFilter !== filter ? { backgroundColor: '#F5F0E8', color: '#5C4A3A', border: '1px solid #E8DFD3' } : {}}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* 6-Card Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBats.map((bat) => (
            <div
              key={bat.id}
              className="glass-panel rounded-2xl p-5 glass-panel-hover flex flex-col justify-between group transition-all"
            >
              <div className="space-y-4">

                {/* Product Image & Hover Overlays */}
                <div
                  className="relative h-60 rounded-xl overflow-hidden cursor-pointer"
                  style={{ backgroundColor: '#F5F0E8' }}
                  onClick={() => onOpenQuickView && onOpenQuickView(bat)}
                >
                  <img
                    src={bat.image}
                    alt={bat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badge Tag */}
                  {bat.tag && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase shadow-sm" style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(200,150,62,0.35)', color: '#A67B28' }}>
                      {bat.tag}
                    </span>
                  )}

                  {/* Stock Availability Pill */}
                  {bat.stockText && (
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded text-[9px] font-bold uppercase backdrop-blur-md" style={{ backgroundColor: 'rgba(255,255,255,0.85)', color: '#2D8B46', border: '1px solid rgba(45,139,70,0.25)' }}>
                      {bat.stockText}
                    </span>
                  )}

                  {/* Wishlist Heart */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setWishlist((prev) => ({ ...prev, [bat.id]: !prev[bat.id] }));
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${wishlist[bat.id] ? 'bg-red-500/15 text-red-500' : ''
                      }`}
                    style={!wishlist[bat.id] ? { backgroundColor: 'rgba(255,255,255,0.8)', color: '#9B8B7A', border: '1px solid #E8DFD3' } : { border: '1px solid rgba(239,68,68,0.3)' }}
                    title="Add to Wishlist"
                  >
                    <Heart className={`w-3.5 h-3.5 ${wishlist[bat.id] ? 'fill-current' : ''}`} />
                  </button>

                  {/* Quick View Hover Button */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl gold-bg-gradient text-white text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-4 h-4" />
                      Quick View
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold uppercase tracking-wider" style={{ color: '#C8963E' }}>{bat.category}</span>
                    <div className="flex items-center gap-1 font-bold" style={{ color: '#D97706' }}>
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{bat.rating}</span>
                      <span className="text-[10px] font-normal" style={{ color: '#9B8B7A' }}>({bat.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="font-serif-luxury text-lg font-bold mb-1 line-clamp-1 group-hover:text-[#A67B28] transition-colors" style={{ color: '#2C1810' }}>
                    {bat.title}
                  </h3>

                  <p className="text-xs font-light line-clamp-2 leading-relaxed mb-3" style={{ color: '#5C4A3A' }}>
                    {bat.description}
                  </p>
                </div>
              </div>

              {/* Price & Action Buttons */}
              <div className="pt-4 flex items-center justify-between gap-2" style={{ borderTop: '1px solid #E8DFD3' }}>
                <div>
                  <div className="text-2xl font-bold font-sans" style={{ color: '#8A5A16' }}>
                    ₹{bat.price.toLocaleString('en-IN')}
                  </div>
                  {bat.oldPrice && (
                    <div className="text-xs line-through" style={{ color: '#9B8B7A' }}>
                      ₹{bat.oldPrice.toLocaleString('en-IN')}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenQuickView && onOpenQuickView(bat)}
                    className="p-2.5 rounded-xl border transition-all cursor-pointer"
                    style={{ borderColor: '#E8DFD3', backgroundColor: '#FDFBF7', color: '#9B8B7A' }}
                    title="Quick Specs & Options"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => handleQuickAdd(e, bat)}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-md ${addedItemIds[bat.id]
                      ? 'bg-emerald-500 text-white'
                      : 'gold-bg-gradient text-white hover:brightness-110'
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

            </div>
          ))}
        </div>

        {/* View All Bats Button CTA */}
        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate('bats')}
            className="px-8 py-3.5 rounded-xl border font-bold text-xs uppercase tracking-widest transition-all shadow-lg inline-flex items-center gap-2 cursor-pointer"
            style={{ borderColor: '#C8963E', color: '#A67B28' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#C8963E'; e.currentTarget.style.color = '#FFFFFF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#A67B28'; }}
          >
            <Hammer className="w-4 h-4" />
            <span>Explore All 24+ Cricket Bats</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </section>

      {/* Heritage & Craft Overview */}
      <Heritage />

      {/* Testimonials */}
      <Testimonials />

      {/* Contact Section with Direct Mail, WhatsApp & Message Form */}
      <Contact onShowToast={onShowToast} />

    </div>
  );
}
