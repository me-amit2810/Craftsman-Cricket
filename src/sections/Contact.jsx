import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Check, MessageSquare, ExternalLink, Copy } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Contact({ onShowToast }) {
  const [inquiryType, setInquiryType] = useState('Fitting Session Booking');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const RECIPIENT_EMAIL = 'craftsmancricket@gmail.com';

  // Construct mailto link
  const constructMailtoUrl = () => {
    const subject = encodeURIComponent(`[${inquiryType}] ${name || 'Cricket Inquiry'} - Craftsman Website`);
    const body = encodeURIComponent(
      `Full Name: ${name || 'N/A'}\n` +
      `Email: ${email || 'N/A'}\n` +
      `Phone/WhatsApp: ${phone || 'N/A'}\n` +
      `Inquiry Category: ${inquiryType}\n\n` +
      `Message Details:\n${message || 'No additional notes provided.'}\n\n` +
      `Sent via Craftsman Cricket Direct Mail`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  // Construct Gmail webmail compose link
  const constructGmailUrl = () => {
    const subject = encodeURIComponent(`[${inquiryType}] ${name || 'Cricket Inquiry'} - Craftsman Website`);
    const body = encodeURIComponent(
      `Full Name: ${name || 'N/A'}\n` +
      `Email: ${email || 'N/A'}\n` +
      `Phone/WhatsApp: ${phone || 'N/A'}\n` +
      `Inquiry Category: ${inquiryType}\n\n` +
      `Message Details:\n${message || 'No additional notes provided.'}\n\n` +
      `Sent via Craftsman Cricket Direct Mail`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${RECIPIENT_EMAIL}&su=${subject}&body=${body}`;
  };

  const handleDirectEmailSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      if (onShowToast) {
        onShowToast('Please fill in your Name, Email, and Message.');
      } else {
        alert('Please fill in your Name, Email, and Message before sending.');
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Try posting to backend API first
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message, inquiryType })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubmittedSuccess(true);
        if (onShowToast) onShowToast(data.message || 'Inquiry submitted! Artisan will reply shortly.');
      } else {
        // Fallback: launch mailto
        window.location.href = constructMailtoUrl();
        setSubmittedSuccess(true);
        if (onShowToast) onShowToast('Opening email client to send message!');
      }
    } catch (err) {
      // Server offline / CORS fallback
      window.location.href = constructMailtoUrl();
      setSubmittedSuccess(true);
      if (onShowToast) onShowToast('Opening email client to send message!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RECIPIENT_EMAIL);
    setCopiedEmail(true);
    if (onShowToast) onShowToast('Email address copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#FDFBF7' }}>
      <div className="max-w-7xl mx-auto">

        {/* Brand Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <img src={logo} alt="Craftsman Cricket Logo" className="w-16 h-16 object-contain mx-auto mb-4" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold block mb-2" style={{ color: '#8A5A16' }}>
            Direct Mail Concierge Service
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold mb-3" style={{ color: '#2C1810' }}>
            SEND DIRECT <span className="gold-text-gradient">EMAIL</span>
          </h2>
          <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: '#5C4A3A' }}>
            No backend or server registration needed. Fill in your requirements below and send an instant direct email to our master craftsman.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Contact Info & Direct WhatsApp / Quick Copy Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Quick Email Dispatch Card */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gold-bg-gradient text-white flex items-center justify-center font-bold shadow-md">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury font-bold text-base text-amber-950">Direct Email Dispatch</h3>
                    <span className="text-xs text-amber-800 font-medium">{RECIPIENT_EMAIL}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={handleCopyEmail}
                  className="py-2.5 px-3 rounded-xl bg-white border border-amber-300 text-amber-900 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-amber-100 transition-all cursor-pointer shadow-xs"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                </button>

                <a
                  href={constructGmailUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-white border border-amber-300 text-amber-900 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-amber-100 transition-all cursor-pointer shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-700" />
                  <span>Open Gmail</span>
                </a>
              </div>
            </div>

            {/* Direct WhatsApp Callout Card */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold shadow-md">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury font-bold text-base text-emerald-950">Instant WhatsApp Chat</h3>
                    <span className="text-xs text-emerald-700 font-medium">Quick responses within 15 mins</span>
                  </div>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed mb-4">
                  Prefer a direct chat? Message master artisan on WhatsApp to send photos, ask about stock, or discuss custom bat specs.
                </p>
              </div>
              <a
                href="https://wa.me/919155190406?text=Hi%20Craftsman%20Cricket!%20I%20have%20a%20question%20about%20your%20bats."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider text-center shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Chat on WhatsApp Now</span>
              </a>
            </div>

            {/* Info Cards */}
            <div className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-sm space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#F5F0E8] text-[#8A5A16]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>Craftsman Workshop</h3>
                  <p className="text-xs font-light" style={{ color: '#5C4A3A' }}>Craftsman Cricket Atelier, India</p>
                  <a href="https://craftsmancricket.com" target="_blank" rel="noopener noreferrer" className="text-[11px] font-semibold hover:underline block mt-0.5" style={{ color: '#8A5A16' }}>
                    craftsmancricket.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#F5F0E8] text-[#8A5A16]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>Direct Mail Recipient</h3>
                  <a href={`mailto:${RECIPIENT_EMAIL}`} className="text-xs font-light hover:underline" style={{ color: '#5C4A3A' }}>
                    {RECIPIENT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#F5F0E8] text-[#8A5A16]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>Direct Phone</h3>
                  <a href="tel:+919155190406" className="text-xs font-light hover:underline" style={{ color: '#5C4A3A' }}>
                    +91 91551 90406
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#F5F0E8] text-[#8A5A16]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-luxury font-bold text-sm" style={{ color: '#2C1810' }}>Social Media</h3>
                  <a href="https://instagram.com/craftsmancricket" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold hover:underline" style={{ color: '#8A5A16' }}>
                    @craftsmancricket
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Form: Direct Mail Dispatcher (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 border border-[#E8DFD3] shadow-md space-y-6">

              <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD3]">
                <div>
                  <span className="text-xs uppercase tracking-widest font-semibold block" style={{ color: '#8A5A16' }}>
                    Client-Side Direct Dispatch
                  </span>
                  <h3 className="font-serif-luxury text-xl font-bold" style={{ color: '#2C1810' }}>
                    DIRECT MAIL FORM
                  </h3>
                </div>
                {/* <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold uppercase tracking-wider border border-emerald-200">
                  No Backend Required
                </div> */}
              </div>

              <form onSubmit={handleDirectEmailSubmit} className="space-y-5">

                {/* Category Pill Toggle */}
                <div>
                  <label className="text-xs uppercase tracking-widest font-semibold block mb-2" style={{ color: '#8A5A16' }}>
                    Inquiry Category
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Fitting Session Booking', 'Custom Bat Inquiry', 'Custom Jersey Order', 'General Question'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInquiryType(type)}
                        className={`py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider font-semibold border transition-all cursor-pointer ${inquiryType === type
                            ? 'border-[#C8963E] bg-[#F5F0E8] text-[#8A5A16] shadow-sm'
                            : 'border-[#E8DFD3] bg-white text-[#5C4A3A] hover:bg-[#FDFBF7]'
                          }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold block mb-1" style={{ color: '#5C4A3A' }}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-wider font-semibold block mb-1" style={{ color: '#5C4A3A' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-semibold block mb-1" style={{ color: '#5C4A3A' }}>
                    Phone / WhatsApp Number (Optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-semibold block mb-1" style={{ color: '#5C4A3A' }}>
                    Your Message / Requirements *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your preferred bat profile, willow grade, weight range, or custom jersey specifications..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#FDFBF7] text-[#2C1810] border border-[#E8DFD3] rounded-xl px-4 py-3 text-sm focus:border-[#C8963E] focus:outline-none"
                  />
                </div>

                {/* Direct Action Buttons */}
                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl gold-bg-gradient text-white font-bold text-sm uppercase tracking-widest hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer gold-glow transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Direct Email</span>
                  </button>

                  <a
                    href={constructGmailUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl border border-[#C8963E] text-[#8A5A16] hover:bg-[#F5F0E8] font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Pre-filled in Gmail Webmail</span>
                  </a>
                </div>

                <p className="text-[11px] text-[#9B8B7A] text-center pt-1">
                  Clicking either button instantly pre-fills your inquiry into your email app addressed to <strong className="text-[#8A5A16]">{RECIPIENT_EMAIL}</strong>.
                </p>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
