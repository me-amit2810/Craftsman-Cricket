import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Compass, ChevronRight, Search, Sparkles, Heart, ShieldCheck, Truck } from 'lucide-react';
import logo from '../assets/logo.png';


export default function Navbar({ cartCount, onOpenCart, currentPage, onNavigate, onOpenSearch, onOpenManufacturerModal, wishlistCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', name: 'Home' },
    { id: 'bats', name: 'Bats' },
    { id: 'jerseys', name: 'Jerseys' },
    { id: 'quiz', name: 'Sizing' },
    { id: 'about', name: 'About' },
    { id: 'contact', name: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b transition-all duration-300" style={{ backgroundColor: 'rgba(253,251,247,0.95)', backdropFilter: 'blur(16px)', borderColor: '#E8DFD3' }}>

      {/* Top E-Commerce Announcement Ticker */}
      <div className="border-b py-1.5 px-4 text-center text-[11px] font-outfit" style={{ background: 'linear-gradient(to right, #F5F0E8, #FDF5E6, #F5F0E8)', borderColor: '#E8DFD3', color: '#5C4A3A' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-6 overflow-hidden">
          <span className="flex items-center gap-1.5 font-semibold" style={{ color: '#8A5A16' }}>
            <Truck className="w-3.5 h-3.5" />
            Free Fast Worldwide Shipping on Orders Above ₹1,999 🌍
          </span>
          <span className="hidden md:inline-block" style={{ color: '#D4C5B0' }}>•</span>
          <span className="hidden md:flex items-center gap-1.5" style={{ color: '#5C4A3A' }}>
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: '#8A5A16' }} />
            100% Handcrafted Grade 1+ English & Kashmir Willow
          </span>
          <span className="hidden lg:inline-block" style={{ color: '#D4C5B0' }}>•</span>
          <span className="hidden lg:inline font-semibold" style={{ color: '#8A5A16' }}>
            Use Code <code className="px-1.5 py-0.5 rounded font-mono text-[#8A5A16]" style={{ backgroundColor: 'rgba(200,150,62,0.12)' }}>FREEOIL</code> for Free Oiling & Knocking
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* Brand Badge */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 group text-left cursor-pointer border-none bg-transparent focus:outline-none flex-shrink-0"
          aria-label="CRAFTSMAN Homepage"
        >
          <div className="w-12 h-12 flex items-center justify-center">
            <img src={logo} alt="Craftsman Logo" className="w-full h-full object-contain" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg sm:text-xl tracking-wide gold-text-gradient leading-none">
              CRAFTSMAN CRICKET
            </span>
            <span className="text-[9px] uppercase tracking-widest font-semibold mt-0.5 text-[#8A5A16]">
              Handcrafted in India 🇮🇳
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5 flex-nowrap overflow-x-auto no-scrollbar py-1">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`text-s font-semibold tracking-wide transition-all whitespace-nowrap py-1.5 px-3.5 rounded-lg cursor-pointer border-none bg-transparent flex-shrink-0 ${isActive
                  ? 'text-white gold-bg-gradient font-bold shadow-sm'
                  : link.highlight
                    ? 'hover:bg-[#C8963E]/10'
                    : 'hover:bg-[#F5F0E8]'
                  }`}
                style={!isActive ? { color: link.highlight ? '#A67B28' : '#5C4A3A' } : {}}
              >
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  {link.highlight && !isActive && <Sparkles className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#A67B28' }} />}
                  {link.name}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-shrink-0">

          {/* Search Trigger Button */}
          <button
            onClick={onOpenSearch}
            aria-label="Search Catalog"
            className="p-2.5 rounded-xl border transition-all cursor-pointer group flex-shrink-0"
            style={{ borderColor: '#E8DFD3', backgroundColor: '#FDFBF7', color: '#9B8B7A' }}
            title="Search Bats, Jerseys & Gear"
            onMouseEnter={(e) => { e.currentTarget.style.color = '#A67B28'; e.currentTarget.style.borderColor = '#C8963E'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#9B8B7A'; e.currentTarget.style.borderColor = '#E8DFD3'; }}
          >
            <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>

          {/* Size Guide CTA */}
          <button
            onClick={() => onNavigate('quiz')}
            className="hidden xl:flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl border transition-all cursor-pointer whitespace-nowrap shadow-xs"
            style={{ borderColor: '#C8963E', color: '#A67B28' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#C8963E'; e.currentTarget.style.color = '#FFFFFF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#A67B28'; }}
          >
            <Compass className="w-4 h-4" />
            <span>Size Guide</span>
          </button>

          {/* Custom Design Manufacturer Direct CTA */}
          <button
            onClick={() => onOpenManufacturerModal && onOpenManufacturerModal('bat')}
            className="hidden lg:flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl gold-bg-gradient text-white shadow-sm hover:brightness-110 transition-all cursor-pointer whitespace-nowrap gold-glow"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Custom Orders</span>
          </button>

          {/* Cart Icon Button */}
          <button
            onClick={onOpenCart}
            aria-label="Shopping Cart"
            className="relative p-2.5 rounded-xl border transition-all cursor-pointer group flex-shrink-0"
            style={{ borderColor: '#C8963E', backgroundColor: '#FDFBF7', color: '#A67B28' }}
          >
            <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 gold-bg-gradient text-white text-[10px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 focus:outline-none flex-shrink-0"
            style={{ color: '#5C4A3A' }}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t px-4 py-3 space-y-1.5 animate-in slide-in-from-top-2" style={{ backgroundColor: '#FDFBF7', borderColor: '#E8DFD3' }}>
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(link.id);
                }}
                className={`w-full flex items-center justify-between text-xs font-bold tracking-wider uppercase py-2.5 px-3 rounded-lg transition-all cursor-pointer text-left border-none ${isActive
                  ? 'gold-bg-gradient text-white'
                  : ''
                  }`}
                style={!isActive ? { color: '#5C4A3A', backgroundColor: 'transparent' } : {}}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = '#F5F0E8'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
