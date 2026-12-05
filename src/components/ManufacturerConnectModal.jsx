import React, { useState } from 'react';
import { X, MessageSquare, Mail, Phone, Sparkles, Hammer, Shirt, Send, Check, ExternalLink, ShieldCheck, ArrowRight } from 'lucide-react';

const RECIPIENT_EMAIL = 'craftsmancricket@gmail.com';
const MANUFACTURER_PHONE = '+919155190406';

export default function ManufacturerConnectModal({ isOpen, onClose, initialType = 'bat', onShowToast }) {
  const [designType, setDesignType] = useState(initialType); // 'bat' | 'jersey'
  
  // Bat Form Options
  const [willowGrade, setWillowGrade] = useState('Players Reserve Grade 1+ English Willow');
  const [sweetSpot, setSweetSpot] = useState('Mid Sweet Spot (All-Round)');
  const [weight, setWeight] = useState('2lb 9oz');
  const [handleType, setHandleType] = useState('Semi-Oval 12-Piece Cane');
  const [engravingText, setEngravingText] = useState('');
  
  // Jersey Form Options
  const [jerseyFabric, setJerseyFabric] = useState('Air-Mesh DryFit Pro');
  const [jerseyCollar, setJerseyCollar] = useState('V-Neck Collar');
  const [teamQuantity, setTeamQuantity] = useState('11-20 Kits');
  const [jerseyPrimaryColor, setJerseyPrimaryColor] = useState('Midnight Obsidian & Gold');
  const [playerNameNumber, setPlayerNameNumber] = useState('');

  // Contact Info
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  // Build WhatsApp pre-filled text
  const getWhatsAppMessage = () => {
    if (designType === 'bat') {
      return encodeURIComponent(
        `Hi Craftsman Cricket! 🏏 I want to custom design a Cricket Bat directly with the manufacturer.\n\n` +
        `• Willow Grade: ${willowGrade}\n` +
        `• Sweet Spot: ${sweetSpot}\n` +
        `• Target Weight: ${weight}\n` +
        `• Handle Type: ${handleType}\n` +
        `• Custom Laser Engraving: ${engravingText || 'None'}\n` +
        (notes ? `• Additional Notes: ${notes}\n` : '') +
        `Please share pricing, willow cleft photos, and production timeline.`
      );
    } else {
      return encodeURIComponent(
        `Hi Craftsman Cricket! 👕 I want to order Custom Team Jerseys directly with the manufacturer.\n\n` +
        `• Fabric: ${jerseyFabric}\n` +
        `• Collar Style: ${jerseyCollar}\n` +
        `• Estimated Quantity: ${teamQuantity}\n` +
        `• Primary Color Scheme: ${jerseyPrimaryColor}\n` +
        `• Custom Printing: ${playerNameNumber || 'Team Name & Squad Numbers'}\n` +
        (notes ? `• Additional Notes: ${notes}\n` : '') +
        `Please share design mockups, fabric samples, and custom team quote.`
      );
    }
  };

  const whatsAppUrl = `https://wa.me/919155190406?text=${getWhatsAppMessage()}`;

  // Build Gmail direct mail link
  const getGmailUrl = () => {
    const subject = encodeURIComponent(`[Custom ${designType === 'bat' ? 'Bat Design' : 'Team Jersey Order'}] ${customerName || 'Client Inquiry'} - Craftsman Direct`);
    const body = encodeURIComponent(
      `Full Name: ${customerName || 'N/A'}\n` +
      `Email: ${customerEmail || 'N/A'}\n` +
      `Phone/WhatsApp: ${customerPhone || 'N/A'}\n\n` +
      `CUSTOM ${designType === 'bat' ? 'BAT' : 'JERSEY'} SPECIFICATIONS:\n` +
      (designType === 'bat'
        ? `• Willow Grade: ${willowGrade}\n• Sweet Spot: ${sweetSpot}\n• Weight: ${weight}\n• Handle: ${handleType}\n• Engraving: ${engravingText || 'None'}\n`
        : `• Fabric: ${jerseyFabric}\n• Collar: ${jerseyCollar}\n• Quantity: ${teamQuantity}\n• Colors: ${jerseyPrimaryColor}\n• Name/Number: ${playerNameNumber || 'N/A'}\n`) +
      `\nNotes / Requests:\n${notes || 'Looking forward to discussing with master craftsman.'}\n\n` +
      `Sent via Craftsman Manufacturer Direct Connect`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${RECIPIENT_EMAIL}&su=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName || !customerEmail) {
      alert('Please provide your name and email address.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        inquiryType: designType === 'bat' ? 'Custom Bat Manufacturer Inquiry' : 'Custom Jersey Manufacturer Inquiry',
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        message: designType === 'bat'
          ? `Willow: ${willowGrade}, SweetSpot: ${sweetSpot}, Weight: ${weight}, Handle: ${handleType}, Engraving: ${engravingText}. Notes: ${notes}`
          : `Fabric: ${jerseyFabric}, Collar: ${jerseyCollar}, Qty: ${teamQuantity}, Colors: ${jerseyPrimaryColor}, Print: ${playerNameNumber}. Notes: ${notes}`
      };

      const res = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
        if (onShowToast) onShowToast(data.message || 'Custom design inquiry sent directly to manufacturer!');
      } else {
        // Fallback: open WhatsApp directly
        window.open(whatsAppUrl, '_blank');
        setSubmitted(true);
        if (onShowToast) onShowToast('Opening WhatsApp to chat with manufacturer!');
      }
    } catch (err) {
      window.open(whatsAppUrl, '_blank');
      setSubmitted(true);
      if (onShowToast) onShowToast('Opening WhatsApp to chat with manufacturer!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border border-[#E8DFD3] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header Banner */}
        <div className="p-6 bg-gradient-to-r from-[#2C1810] via-[#3A2218] to-[#2C1810] text-white relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8963E]/20 border border-[#C8963E]/40 text-[#E8C97A] text-[10px] font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E8C97A]" />
            Manufacturer Direct Concierge
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-white">
            DESIGN WITH THE <span className="gold-text-gradient">MANUFACTURER</span>
          </h2>
          <p className="text-xs sm:text-sm font-light text-[#D5C7B8] mt-1">
            Connect directly with our Master Artisan to customize Grade 1+ English Willow bats & team jerseys.
          </p>

          {/* Toggle Bat / Jersey */}
          <div className="flex p-1 mt-4 rounded-xl bg-black/30 border border-white/10 max-w-md">
            <button
              onClick={() => { setDesignType('bat'); setSubmitted(false); }}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                designType === 'bat' ? 'gold-bg-gradient text-white shadow-md' : 'text-[#D5C7B8] hover:text-white'
              }`}
            >
              <Hammer className="w-3.5 h-3.5" />
              <span>1. Custom Cricket Bat</span>
            </button>
            <button
              onClick={() => { setDesignType('jersey'); setSubmitted(false); }}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                designType === 'jersey' ? 'gold-bg-gradient text-white shadow-md' : 'text-[#D5C7B8] hover:text-white'
              }`}
            >
              <Shirt className="w-3.5 h-3.5" />
              <span>2. Custom Pro Jersey</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">

          {/* Direct WhatsApp Callout Banner */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold shadow-md flex-shrink-0">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-sm text-emerald-950">Instant WhatsApp Master Connect</h3>
                <p className="text-xs text-emerald-800">
                  Send your specs directly to our craftsman on WhatsApp for immediate photo proof & cleft selection.
                </p>
              </div>
            </div>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
            >
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Custom Spec Form */}
          {submitted ? (
            <div className="p-8 rounded-2xl bg-amber-50 border border-amber-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full gold-bg-gradient text-white flex items-center justify-center mx-auto shadow-md">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif-luxury font-bold text-lg text-amber-950">Design Inquiry Received!</h3>
              <p className="text-xs text-amber-900 max-w-md mx-auto leading-relaxed">
                Our Master Craftsman will review your custom {designType === 'bat' ? 'bat specs' : 'jersey requirements'} and reach out via Email / WhatsApp within 2-4 hours.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Also Message on WhatsApp</span>
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl border border-amber-300 text-amber-900 font-semibold text-xs uppercase tracking-wider"
                >
                  Submit Another Design
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">

              {designType === 'bat' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Willow & Edition Grade</label>
                      <select value={willowGrade} onChange={(e) => setWillowGrade(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none">
                        <optgroup label="J S Wright English Willow">
                          <option value="J S Wright English Willow - Ultimate Edition (₹38,800)">J S Wright English Willow - Ultimate Edition (₹38,800)</option>
                          <option value="J S Wright English Willow - Players Edition (₹24,800)">J S Wright English Willow - Players Edition (₹24,800)</option>
                          <option value="J S Wright English Willow - Limited Edition (₹18,800)">J S Wright English Willow - Limited Edition (₹18,800)</option>
                          <option value="J S Wright English Willow - Grade 1 (₹12,800)">J S Wright English Willow - Grade 1 (₹12,800)</option>
                          <option value="J S Wright English Willow - Grade 2 (₹8,800)">J S Wright English Willow - Grade 2 (₹8,800)</option>
                        </optgroup>
                        <optgroup label="Kashmir Willow">
                          <option value="Kashmir Willow - Players Grade (₹5,500)">Kashmir Willow - Players Grade (₹5,500)</option>
                          <option value="Kashmir Willow - Limited Edition (₹4,500)">Kashmir Willow - Limited Edition (₹4,500)</option>
                          <option value="Kashmir Willow - Grade 1 (₹3,500)">Kashmir Willow - Grade 1 (₹3,500)</option>
                          <option value="Kashmir Willow - Grade 2 (₹2,500)">Kashmir Willow - Grade 2 (₹2,500)</option>
                        </optgroup>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Sweet Spot Profile</label>
                      <select value={sweetSpot} onChange={(e) => setSweetSpot(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none">
                        <option value="Mid Sweet Spot (All-Round)">Mid Sweet Spot (All-Round)</option>
                        <option value="Low Sweet Spot (Subcontinent / Slow Pitches)">Low Sweet Spot (Toe-Loaded Power)</option>
                        <option value="High Sweet Spot (Bounce & Cross-Bat Shots)">High Sweet Spot (Feather Pickup)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Preferred Weight</label>
                      <select value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none">
                        <option value="2lb 7oz (Ultra Light)">2lb 7oz (Ultra Light)</option>
                        <option value="2lb 8oz (Light Balance)">2lb 8oz (Light Balance)</option>
                        <option value="2lb 9oz (Standard Pro Weight)">2lb 9oz (Standard Pro Weight)</option>
                        <option value="2lb 10oz (Heavy Power)">2lb 10oz (Heavy Power)</option>
                        <option value="2lb 11oz+ (Monster Swell)">2lb 11oz+ (Monster Swell)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Handle Construction</label>
                      <select value={handleType} onChange={(e) => setHandleType(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none">
                        <option value="Semi-Oval 12-Piece Cane">Semi-Oval 12-Piece Cane (Flex & Control)</option>
                        <option value="Round 9-Piece Cane">Round 9-Piece Cane (Traditional)</option>
                        <option value="Full-Oval Power Cane">Full-Oval Power Cane (Top Hand Grip)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Laser Engraving Text (Optional)</label>
                    <input
                      type="text"
                      maxLength={25}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value.toUpperCase())}
                      placeholder="E.G. R. SHARMA #18"
                      className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none uppercase tracking-wider"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Jersey Fabric Type</label>
                      <select value={jerseyFabric} onChange={(e) => setJerseyFabric(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none">
                        <option value="Air-Mesh DryFit Pro">Air-Mesh DryFit Pro (Breathable)</option>
                        <option value="Interlock Hydro-Lite">Interlock Hydro-Lite (Stretch Polyester)</option>
                        <option value="Jacquard Engineered Ventilation">Jacquard Engineered Ventilation</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Collar Construction</label>
                      <select value={jerseyCollar} onChange={(e) => setJerseyCollar(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none">
                        <option value="V-Neck Collar">V-Neck Collar</option>
                        <option value="Henley Polo Collar">Henley Polo Collar</option>
                        <option value="Crew Neck Round">Crew Neck Round</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Order Quantity</label>
                      <select value={teamQuantity} onChange={(e) => setTeamQuantity(e.target.value)} className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none">
                        <option value="Single Player Jersey (1 Kit)">Single Player Jersey (1 Kit)</option>
                        <option value="5-10 Kits (Small Squad)">5-10 Kits (Small Squad)</option>
                        <option value="11-20 Kits (Full Team)">11-20 Kits (Full Team)</option>
                        <option value="25+ Kits (Club Bulk Discount)">25+ Kits (Club Bulk Discount)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Team Colors / Theme</label>
                      <input
                        type="text"
                        value={jerseyPrimaryColor}
                        onChange={(e) => setJerseyPrimaryColor(e.target.value)}
                        placeholder="E.g. Royal Blue & Gold Accent"
                        className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider block mb-1 text-[#8A5A16]">Names & Numbers List / Custom Logo Notes</label>
                    <input
                      type="text"
                      value={playerNameNumber}
                      onChange={(e) => setPlayerNameNumber(e.target.value)}
                      placeholder="E.g. Player 1: SMITH #7, Player 2: KOHLI #18, Team Logo attached"
                      className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {/* Contact Info */}
              <div className="pt-2 border-t border-[#E8DFD3] space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-widest block text-[#8A5A16]">Your Direct Contact Details</span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  placeholder="Additional notes for master craftsman (e.g. handle thickness, spine profile, sponsor logos)..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-3.5 py-2.5 text-xs focus:border-[#C8963E] focus:outline-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-3.5 px-4 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer gold-glow"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Send Specs to Manufacturer'}</span>
                  </button>

                  <a
                    href={getGmailUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-4 rounded-xl border border-[#C8963E] text-[#8A5A16] hover:bg-[#F5F0E8] font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in Gmail Webmail</span>
                  </a>
                </div>
              </div>

            </form>
          )}

        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#F5F0E8] border-t border-[#E8DFD3] flex items-center justify-between text-[11px] text-[#5C4A3A] flex-shrink-0">
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#8A5A16]" />
            Direct Manufacturer Guarantee — Craftsman Atelier, India
          </span>
          <a href="tel:+919155190406" className="font-bold hover:underline text-[#8A5A16]">
            Call: +91 91551 90406
          </a>
        </div>

      </div>
    </div>
  );
}
