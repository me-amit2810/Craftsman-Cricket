import React, { useState } from 'react';
import {
  ShoppingBag,
  Menu,
  X,
  Compass,
  ChevronRight,
  Search,
  Sparkles,
  ShieldCheck,
  Truck
} from 'lucide-react';

import logo from '../assets/logo.png';

export default function Navbar({
  cartCount,
  onOpenCart,
  currentPage,
  onNavigate,
  onOpenSearch,
  onOpenManufacturerModal,
  wishlistCount = 0
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', name: 'Home' },
    { id: 'bats', name: 'Bats' },
    { id: 'jerseys', name: 'Jerseys' },
    { id: 'quiz', name: 'Sizing' },
    { id: 'about', name: 'About' },
    { id: 'contact', name: 'Contact' },
  ];

  const handleNavigation = (page) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className="sticky top-0 w-full z-50 border-b transition-all duration-300"
      style={{
        backgroundColor: 'rgba(253,251,247,0.97)',
        backdropFilter: 'blur(16px)',
        borderColor: '#E8DFD3'
      }}
    >

      {/* Announcement Ticker */}
      <div
        className="border-b py-1.5 px-4 text-center text-[11px] font-outfit"
        style={{
          background: 'linear-gradient(to right, #F5F0E8, #FDF5E6, #F5F0E8)',
          borderColor: '#E8DFD3',
          color: '#5C4A3A'
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-6 overflow-hidden">

          <span
            className="flex items-center gap-1.5 font-semibold whitespace-nowrap"
            style={{ color: '#8A5A16' }}
          >
            <Truck className="w-3.5 h-3.5 shrink-0" />
            Free Fast Worldwide Shipping on Orders Above ₹1,999 🌍
          </span>

          <span
            className="hidden md:inline-block"
            style={{ color: '#D4C5B0' }}
          >
            •
          </span>

          <span
            className="hidden md:flex items-center gap-1.5 whitespace-nowrap"
            style={{ color: '#5C4A3A' }}
          >
            <ShieldCheck
              className="w-3.5 h-3.5"
              style={{ color: '#8A5A16' }}
            />
            100% Handcrafted Grade 1+ English & Kashmir Willow
          </span>

          <span
            className="hidden lg:inline-block"
            style={{ color: '#D4C5B0' }}
          >
            •
          </span>

          <span
            className="hidden lg:inline whitespace-nowrap font-semibold"
            style={{ color: '#8A5A16' }}
          >
            Use Code{' '}
            <code
              className="px-1.5 py-0.5 rounded font-mono"
              style={{ backgroundColor: 'rgba(200,150,62,0.12)' }}
            >
              FREEOIL
            </code>
            {' '}for Free Oiling & Knocking
          </span>

        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">

        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation('home')}
          className="flex items-center gap-2 sm:gap-3 group text-left cursor-pointer border-none bg-transparent focus:outline-none shrink-0"
          aria-label="CRAFTSMAN Homepage"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
            <img
              src={logo}
              alt="Craftsman Logo"
              className="w-full h-full object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>

          <div className="flex flex-col">
            <span className="font-bold text-base sm:text-xl tracking-wide gold-text-gradient leading-none whitespace-nowrap">
              CRAFTSMAN CRICKET
            </span>

            <span className="text-[8px] sm:text-[9px] uppercase tracking-widest font-semibold mt-1 text-[#8A5A16]">
              Handcrafted in India 🇮🇳
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 flex-nowrap overflow-x-auto no-scrollbar py-1">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigation(link.id)}
                className={`text-sm font-semibold tracking-wide transition-all whitespace-nowrap py-1.5 px-3 rounded-lg cursor-pointer border-none bg-transparent shrink-0 ${
                  isActive
                    ? 'text-white gold-bg-gradient font-bold shadow-sm'
                    : 'hover:bg-[#F5F0E8]'
                }`}
                style={!isActive ? { color: '#5C4A3A' } : {}}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

          {/* Search */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Catalog"
            className="p-2 sm:p-2.5 rounded-xl border transition-all cursor-pointer group shrink-0"
            style={{
              borderColor: '#E8DFD3',
              backgroundColor: '#FDFBF7',
              color: '#9B8B7A'
            }}
            title="Search Bats, Jerseys & Gear"
          >
            <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>

          {/* Size Guide */}
          <button
            type="button"
            onClick={() => handleNavigation('quiz')}
            className="hidden xl:flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl border transition-all cursor-pointer whitespace-nowrap"
            style={{
              borderColor: '#C8963E',
              color: '#A67B28'
            }}
          >
            <Compass className="w-4 h-4" />
            <span>Size Guide</span>
          </button>

          {/* Custom Orders */}
          <button
            type="button"
            onClick={() =>
              onOpenManufacturerModal &&
              onOpenManufacturerModal('bat')
            }
            className="hidden lg:flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl gold-bg-gradient text-white shadow-sm hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Custom Orders</span>
          </button>

          {/* Shopping Cart */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Shopping Cart"
            className="relative p-2 sm:p-2.5 rounded-xl border transition-all cursor-pointer group shrink-0"
            style={{
              borderColor: '#C8963E',
              backgroundColor: '#FDFBF7',
              color: '#A67B28'
            }}
          >
            <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />

            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 gold-bg-gradient text-white text-[10px] font-black min-w-5 h-5 px-1 rounded-full flex items-center justify-center shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex md:hidden items-center justify-center w-10 h-10 rounded-lg border cursor-pointer shrink-0"
            style={{
              color: '#5C4A3A',
              borderColor: '#E8DFD3',
              backgroundColor: '#FDFBF7',
              position: 'relative',
              zIndex: 100
            }}
          >
            {mobileMenuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`md:hidden border-t px-4 py-3 space-y-1.5 ${
          mobileMenuOpen ? 'block' : 'hidden'
        }`}
        style={{
          backgroundColor: '#FDFBF7',
          borderColor: '#E8DFD3'
        }}
      >

        {navLinks.map((link) => {
          const isActive = currentPage === link.id;

          return (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavigation(link.id)}
              className={`w-full flex items-center justify-between text-sm font-bold tracking-wide py-3 px-3 rounded-lg transition-all cursor-pointer text-left border-none ${
                isActive
                  ? 'gold-bg-gradient text-white'
                  : 'text-[#5C4A3A] hover:bg-[#F5F0E8]'
              }`}
            >
              <span>{link.name}</span>

              <ChevronRight className="w-4 h-4" />
            </button>
          );
        })}

        {/* Mobile Extra Actions */}
        <div className="pt-2 mt-2 border-t border-[#E8DFD3] flex flex-col gap-2">

          <button
            type="button"
            onClick={() => {
              handleNavigation('quiz');
            }}
            className="w-full flex items-center gap-2 text-sm font-semibold py-3 px-3 rounded-lg text-[#A67B28] hover:bg-[#F5F0E8]"
          >
            <Compass className="w-4 h-4" />
            Size Guide
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenManufacturerModal &&
                onOpenManufacturerModal('bat');
            }}
            className="w-full flex items-center gap-2 text-sm font-semibold py-3 px-3 rounded-lg text-[#A67B28] hover:bg-[#F5F0E8]"
          >
            <Sparkles className="w-4 h-4" />
            Custom Orders
          </button>

        </div>
      </div>

    </header>
  );
}
