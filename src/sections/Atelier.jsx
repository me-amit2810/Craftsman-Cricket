import React, { useState } from 'react';
import { Hammer, Shirt, Sparkles, Check, Send, ShoppingBag } from 'lucide-react';
import BatVisualizer from '../components/BatVisualizer';
import JerseyVisualizer from '../components/JerseyVisualizer';

// Bat Options
const WILLOW_GRADES = [
  { name: 'Players Reserve Grade 1+', price: 24999, desc: 'Top 0.5% unbleached clefts, 10-14 straight narrow grains, zero blemishes.' },
  { name: 'Pro Grade 1 English Willow', price: 19999, desc: 'Selected Grade 1 clefts, 7-10 clean grains, supreme balance.' },
  { name: 'Performance Grade 2 Willow', price: 14999, desc: 'High performance clefts, excellent power response.' }
];

const SWEET_SPOTS = [
  { id: 'low',  name: 'Low Sweet Spot',  desc: 'Toe-loaded profile engineered for slow, low-bouncing surfaces.' },
  { id: 'mid',  name: 'Mid Sweet Spot',  desc: 'Versatile all-around profile optimized for multi-format play.' },
  { id: 'high', name: 'High Sweet Spot', desc: 'Light pickup profile for fast, bouncy pitches and cross-bat shots.' }
];

const WEIGHTS      = ['2lb 7oz', '2lb 8oz', '2lb 9oz', '2lb 10oz', '2lb 11oz', '3lb 0oz'];
const HANDLE_TYPES = ['Semi-Oval 12-Piece Cane', 'Round 9-Piece Cane', 'Full-Oval Power Cane'];

const GRIP_COLORS = [
  { id: 'obsidian', name: 'Obsidian Black', hex: '#121212' },
  { id: 'crimson',  name: 'Crimson Red',    hex: '#8B0000' },
  { id: 'gold',     name: 'Royal Gold',     hex: '#C8963E' },
  { id: 'navy',     name: 'Navy Blue',      hex: '#000080' },
  { id: 'white',    name: 'Pure White',     hex: '#FFFFFF' }
];

// Jersey Options
const JERSEY_SIZES          = ['S (38")', 'M (40")', 'L (42")', 'XL (44")', 'XXL (46")', '3XL (48")'];
const JERSEY_FABRICS        = [
  { name: 'Air-Mesh DryFit Pro',   price: 2999, desc: 'Breathable lightweight multi-channel mesh for maximum cooling.' },
  { name: 'Interlock Hydro-Lite',  price: 2499, desc: 'Ultra-soft moisture-wicking interlock stretch polyester.' }
];
const JERSEY_COLLARS        = ['V-Neck', 'Henley Polo', 'Crew Neck'];
const JERSEY_PRIMARY_COLORS = ['Midnight Obsidian', 'Royal Obsidian', 'Emerald Volt', 'Crimson Gold', 'Carbon Silver'];
const JERSEY_ACCENT_COLORS  = ['Gold', 'White', 'Black', 'Volt Green'];

export default function Atelier({ onAddToCart, onShowToast }) {
  const [atelierMode, setAtelierMode] = useState('bat'); // 'bat' | 'jersey'

  // ─── Bat State ───────────────────────────────────────────────────────────────
  const [willow,    setWillow]    = useState(WILLOW_GRADES[0]);
  const [sweetSpot, setSweetSpot] = useState(SWEET_SPOTS[1]);
  const [weight,    setWeight]    = useState('2lb 9oz');
  const [handle,    setHandle]    = useState(HANDLE_TYPES[0]);
  const [grip,      setGrip]      = useState(GRIP_COLORS[2]);
  const [engraving, setEngraving] = useState('CRAFTSMAN #01');

  // ─── Jersey State ─────────────────────────────────────────────────────────────
  const [jerseySize,    setJerseySize]    = useState('L (42")');
  const [jerseyFabric,  setJerseyFabric]  = useState(JERSEY_FABRICS[0]);
  const [jerseyCollar,  setJerseyCollar]  = useState(JERSEY_COLLARS[0]);
  const [jerseyPrimary, setJerseyPrimary] = useState(JERSEY_PRIMARY_COLORS[0]);
  const [jerseyAccent,  setJerseyAccent]  = useState(JERSEY_ACCENT_COLORS[0]);
  const [jerseyName,    setJerseyName]    = useState('CRAFTSMAN');
  const [jerseyNumber,  setJerseyNumber]  = useState('18');

  // ─── Customer / Submit ────────────────────────────────────────────────────────
  const [customerName,  setCustomerName]  = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submitting,    setSubmitting]    = useState(false);
  const [submitted,     setSubmitted]     = useState(false);

  const totalPrice = atelierMode === 'bat' ? willow.price : jerseyFabric.price;

  // ─── Add to Cart ──────────────────────────────────────────────────────────────
  const handleAddToCartCustom = () => {
    if (atelierMode === 'bat') {
      onAddToCart({
        id: `custom-bat-${Date.now()}`,
        title: `Custom Bespoke Bat (${willow.name})`,
        category: 'Custom Atelier',
        price: totalPrice,
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
        specs: [
          `Willow: ${willow.name}`,
          `Sweet Spot: ${sweetSpot.name}`,
          `Weight: ${weight}`,
          `Handle: ${handle}`,
          `Grip Color: ${grip.name}`,
          `Laser Engraving: "${engraving || 'None'}"`
        ]
      });
      if (onShowToast) onShowToast('Custom bat added to cart!');
    } else {
      onAddToCart({
        id: `custom-jersey-${Date.now()}`,
        title: `Custom Pro Jersey (${jerseyName || 'PLAYER'} #${jerseyNumber || '00'})`,
        category: 'Custom Jerseys',
        price: totalPrice,
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
        specs: [
          `Size: ${jerseySize}`,
          `Fabric: ${jerseyFabric.name}`,
          `Collar: ${jerseyCollar}`,
          `Color Scheme: ${jerseyPrimary} / ${jerseyAccent}`,
          `Name Print: "${jerseyName || 'N/A'}"`,
          `Squad Number: "${jerseyNumber || 'N/A'}"`
        ]
      });
      if (onShowToast) onShowToast('Custom Pro Jersey added to cart!');
    }
  };

  // ─── Submit to Backend ────────────────────────────────────────────────────────
  const handleSubmitDesign = async (e) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerPhone) {
      alert('Please fill in your contact details before submitting your custom design.');
      return;
    }
    setSubmitting(true);
    try {
      const payload = atelierMode === 'bat'
        ? { willowGrade: willow.name, sweetSpot: sweetSpot.name, weight, handleType: handle, gripColor: grip.name, engraving, price: totalPrice, name: customerName, email: customerEmail, phone: customerPhone }
        : { inquiryType: 'Custom Jersey Order', message: `Jersey Size: ${jerseySize}, Collar: ${jerseyCollar}, Primary: ${jerseyPrimary}, Accent: ${jerseyAccent}, Name: ${jerseyName}, Number: ${jerseyNumber}`, name: customerName, email: customerEmail, phone: customerPhone };

      const url = `http://localhost:5000/api/${atelierMode === 'bat' ? 'custom-bats' : 'inquiries'}`;
      const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        if (onShowToast) onShowToast(data.message || 'Custom design submitted successfully!');
      } else {
        alert(data.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      console.warn('API Error, simulated mode:', err);
      setSubmitted(true);
      if (onShowToast) onShowToast('Design submitted! (Simulated Mode)');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="atelier" className="py-20 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#FDFBF7' }}>
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8DFD3] shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5" style={{ color: '#8A5A16' }} />
            <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#8A5A16' }}>
              Bespoke Atelier Customizer Studio
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold mb-4" style={{ color: '#2C1810' }}>
            DESIGN YOUR <span className="gold-text-gradient">CRICKET EQUIPMENT</span>
          </h2>
          <p className="text-sm sm:text-base font-light mb-8" style={{ color: '#5C4A3A' }}>
            Select your specs for a Custom Cricket Bat or Custom Pro Team Jersey below.
          </p>

          {/* Mode Switcher */}
          <div className="inline-flex p-1.5 rounded-2xl bg-[#F5F0E8] border border-[#E8DFD3] max-w-md w-full shadow-inner">
            <button
              onClick={() => setAtelierMode('bat')}
              className={`flex-1 py-3 rounded-xl text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                atelierMode === 'bat' ? 'gold-bg-gradient text-white shadow-md' : 'text-[#5C4A3A] hover:text-[#2C1810]'
              }`}
            >
              <Hammer className="w-4 h-4" />
              <span>1. Custom Cricket Bat</span>
            </button>
            <button
              onClick={() => setAtelierMode('jersey')}
              className={`flex-1 py-3 rounded-xl text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                atelierMode === 'jersey' ? 'gold-bg-gradient text-white shadow-md' : 'text-[#5C4A3A] hover:text-[#2C1810]'
              }`}
            >
              <Shirt className="w-4 h-4" />
              <span>2. Custom Pro Jersey</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">

          {/* LEFT: Live Visualizer */}
          <div className="xl:sticky xl:top-24">
            {atelierMode === 'bat' ? (
              <BatVisualizer
                willowGrade={willow.name}
                sweetSpot={sweetSpot.name}
                weight={weight}
                handleType={handle}
                gripColor={grip.name}
                engraving={engraving}
                edgeThickness="40mm"
                spineHeight="65mm"
              />
            ) : (
              <JerseyVisualizer
                jerseySize={jerseySize}
                jerseyFabric={jerseyFabric.name}
                jerseyCollar={jerseyCollar}
                jerseyPrimaryColor={jerseyPrimary}
                jerseyAccentColor={jerseyAccent}
                jerseyName={jerseyName}
                jerseyNumber={jerseyNumber}
              />
            )}

            {/* Live Spec Summary Card */}
            <div className="mt-4 bg-white rounded-2xl p-4 border border-[#E8DFD3] shadow-sm">
              <div className="text-[10px] uppercase tracking-widest font-bold mb-3 flex items-center gap-1.5" style={{ color: '#8A5A16' }}>
                <Sparkles className="w-3 h-3" />
                Live Specification Blueprint
              </div>
              {atelierMode === 'bat' ? (
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                  {[
                    ['Willow Grade', willow.name.split(' Grade')[0]],
                    ['Sweet Spot',   sweetSpot.name],
                    ['Weight',       weight],
                    ['Handle',       handle.split(' ').slice(0,2).join(' ')],
                    ['Grip Color',   grip.name],
                    ['Engraving',    engraving || '—']
                  ].map(([label, val]) => (
                    <div key={label} className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-medium" style={{ color: '#9B8B7A' }}>{label}</span>
                      <span className="font-semibold truncate" style={{ color: '#2C1810' }}>{val}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                  {[
                    ['Size',         jerseySize],
                    ['Fabric',       jerseyFabric.name.split(' ').slice(0,2).join(' ')],
                    ['Collar',       jerseyCollar],
                    ['Primary',      jerseyPrimary],
                    ['Accent',       jerseyAccent],
                    ['Name / No.',   `${jerseyName || '—'} / #${jerseyNumber || '—'}`]
                  ].map(([label, val]) => (
                    <div key={label} className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider font-medium" style={{ color: '#9B8B7A' }}>{label}</span>
                      <span className="font-semibold truncate" style={{ color: '#2C1810' }}>{val}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Configurator Controls */}
          <div className="space-y-6">

            {atelierMode === 'bat' ? (
              <>
                {/* 1. Willow Grade */}
                <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                    <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">1</span>
                    Select English Willow Cleft Grade
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {WILLOW_GRADES.map((w) => (
                      <div
                        key={w.name}
                        onClick={() => setWillow(w)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          willow.name === w.name
                            ? 'border-[#C8963E] bg-[#F5F0E8] shadow-sm'
                            : 'border-[#E8DFD3] bg-white hover:bg-[#FDFBF7]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>{w.name}</span>
                            {willow.name === w.name && <Check className="w-4 h-4 text-[#8A5A16]" />}
                          </div>
                          <p className="text-xs font-light" style={{ color: '#5C4A3A' }}>{w.desc}</p>
                        </div>
                        <span className="font-serif-luxury font-bold text-lg ml-4 flex-shrink-0" style={{ color: '#8A5A16' }}>₹{w.price.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Sweet Spot */}
                <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                    <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">2</span>
                    Choose Sweet Spot Position
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SWEET_SPOTS.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => setSweetSpot(s)}
                        className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                          sweetSpot.id === s.id
                            ? 'border-[#C8963E] bg-[#F5F0E8] shadow-sm'
                            : 'border-[#E8DFD3] bg-white hover:bg-[#FDFBF7]'
                        }`}
                      >
                        <span className="font-serif-luxury font-bold text-sm block mb-1" style={{ color: '#2C1810' }}>{s.name}</span>
                        <span className="text-[11px] font-light block leading-tight" style={{ color: '#5C4A3A' }}>{s.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Weight & Handle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">3</span>
                      Weight Option
                    </h3>
                    <select value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none">
                      {WEIGHTS.map((wt) => <option key={wt} value={wt}>{wt}</option>)}
                    </select>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">4</span>
                      Handle Construction
                    </h3>
                    <select value={handle} onChange={(e) => setHandle(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none">
                      {HANDLE_TYPES.map((h) => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </div>
                </div>

                {/* 4. Grip & Engraving */}
                <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm space-y-5">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">5</span>
                      Grip Color Customization
                    </h3>
                    <div className="flex items-center gap-4">
                      {GRIP_COLORS.map((g) => (
                        <button
                          key={g.id}
                          onClick={() => setGrip(g)}
                          className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${grip.id === g.id ? 'border-[#C8963E] scale-110 shadow-md' : 'border-[#E8DFD3]'}`}
                          style={{ backgroundColor: g.hex }}
                          title={g.name}
                        >
                          {grip.id === g.id && <Check className={`w-4 h-4 ${g.id === 'white' ? 'text-black' : 'text-white'}`} />}
                        </button>
                      ))}
                      <span className="text-xs font-medium ml-2" style={{ color: '#2C1810' }}>{grip.name}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-2 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">6</span>
                      Laser Blade Engraving (Optional)
                    </h3>
                    <input
                      type="text"
                      maxLength={25}
                      value={engraving}
                      onChange={(e) => setEngraving(e.target.value.toUpperCase())}
                      placeholder="E.G. YOUR INITIALS OR TEAM NAME"
                      className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none uppercase tracking-wider"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* 1. Fabric */}
                <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                    <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">1</span>
                    Select Pro Jersey Fabric
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {JERSEY_FABRICS.map((f) => (
                      <div
                        key={f.name}
                        onClick={() => setJerseyFabric(f)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          jerseyFabric.name === f.name
                            ? 'border-[#C8963E] bg-[#F5F0E8] shadow-sm'
                            : 'border-[#E8DFD3] bg-white hover:bg-[#FDFBF7]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>{f.name}</span>
                            {jerseyFabric.name === f.name && <Check className="w-4 h-4 text-[#8A5A16]" />}
                          </div>
                          <p className="text-xs font-light mt-1" style={{ color: '#5C4A3A' }}>{f.desc}</p>
                        </div>
                        <span className="font-serif-luxury font-bold text-lg ml-4 flex-shrink-0" style={{ color: '#8A5A16' }}>₹{f.price.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Size & Collar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">2</span>
                      Jersey Size
                    </h3>
                    <select value={jerseySize} onChange={(e) => setJerseySize(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none">
                      {JERSEY_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">3</span>
                      Collar Construction
                    </h3>
                    <select value={jerseyCollar} onChange={(e) => setJerseyCollar(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none">
                      {JERSEY_COLLARS.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* 3. Colors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">4</span>
                      Primary Torso Color
                    </h3>
                    <select value={jerseyPrimary} onChange={(e) => setJerseyPrimary(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none">
                      {JERSEY_PRIMARY_COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-sm">
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                      <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">5</span>
                      Accent Trim Color
                    </h3>
                    <select value={jerseyAccent} onChange={(e) => setJerseyAccent(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none">
                      {JERSEY_ACCENT_COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* 4. Name & Number */}
                <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: '#8A5A16' }}>
                    <span className="w-6 h-6 rounded-full bg-[#F5F0E8] text-[#8A5A16] flex items-center justify-center text-xs border border-[#E8DFD3]">6</span>
                    Back Name & Squad Number
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase font-semibold block mb-1" style={{ color: '#5C4A3A' }}>Player Name</label>
                      <input
                        type="text"
                        maxLength={15}
                        value={jerseyName}
                        onChange={(e) => setJerseyName(e.target.value.toUpperCase())}
                        placeholder="E.G. SMITH"
                        className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none uppercase tracking-wider"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase font-semibold block mb-1" style={{ color: '#5C4A3A' }}>Squad Number</label>
                      <input
                        type="text"
                        maxLength={3}
                        value={jerseyNumber}
                        onChange={(e) => setJerseyNumber(e.target.value)}
                        placeholder="E.G. 18"
                        className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none tracking-wider"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Price & Add to Cart */}
            <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-semibold block" style={{ color: '#9B8B7A' }}>Total Spec Price</span>
                <span className="font-serif-luxury text-3xl font-bold" style={{ color: '#2C1810' }}>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
              <button
                onClick={handleAddToCartCustom}
                className="w-full sm:w-auto px-8 py-4 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all gold-glow"
              >
                <ShoppingBag className="w-4 h-4" />
                Add Custom Item to Cart
              </button>
            </div>

            {/* Submit Design Form */}
            <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#8A5A16' }}>
                <Sparkles className="w-4 h-4" />
                {atelierMode === 'bat' ? 'Submit Design to Master Craftsman' : 'Request Team Order Quote'}
              </h4>

              {submitted ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs text-center space-y-2">
                  <Check className="w-6 h-6 mx-auto text-emerald-600" />
                  <p className="font-semibold">Design Submitted Successfully!</p>
                  <p className="text-[11px] text-emerald-700">Our concierge team will review your specs and contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitDesign} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text" required placeholder="Your Full Name"
                    value={customerName} onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                  <input
                    type="email" required placeholder="Email Address"
                    value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
                      type="tel" required placeholder="Phone Number"
                      value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)}
                      className="flex-1 bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-xs focus:border-[#C8963E] focus:outline-none"
                    />
                    <button
                      type="submit" disabled={submitting}
                      className="px-6 py-3 rounded-xl border border-[#C8963E] text-[#8A5A16] hover:bg-[#F5F0E8] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {submitting ? 'Submitting...' : 'Submit'}
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
