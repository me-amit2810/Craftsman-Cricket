import React, { useState } from 'react';
import { Send, Shield, Phone, Mail, Globe, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Footer({ onShowToast, onNavigate }) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      onShowToast('Subscribed to Craftsman Cricket Journal!');
      setEmail('');
    }
  };

  return (
    <footer className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 font-outfit" style={{ backgroundColor: '#2C1810', color: '#C4B5A5', borderTop: '2px solid #C8963E' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
        
        {/* Brand Col (5 Cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center p-0.5" style={{ border: '1px solid rgba(200,150,62,0.4)', backgroundColor: 'rgba(255,255,255,0.08)' }}>
              <img src={logo} alt="Craftsman Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury text-2xl font-bold tracking-wider leading-none" style={{ color: '#E8C97A' }}>
                CRAFTSMAN
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] font-semibold mt-0.5" style={{ color: '#C8963E' }}>
                India Bespoke Cricket
              </span>
            </div>
          </div>

          <p className="text-xs font-light leading-relaxed max-w-sm" style={{ color: '#D5C7B8' }}>
            India's premier atelier for handcrafted Grade 1+ English Willow Cricket Bats, custom sublimated team jerseys, and bespoke sporting gear.
          </p>

          {/* Social & Contact Direct Pills */}
          <div className="space-y-2 pt-2 text-xs">
            <a
              href="https://instagram.com/craftsmancricket"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-[#E8C97A]"
              style={{ color: '#E8DFD3' }}
            >
              <InstagramIcon className="w-4 h-4" style={{ color: '#E8C97A' }} />
              <span>@craftsmancricket</span>
            </a>
            
            <a
              href="mailto:craftsmancricket@gmail.com"
              className="flex items-center gap-2 transition-colors hover:text-[#E8C97A]"
              style={{ color: '#E8DFD3' }}
            >
              <Mail className="w-4 h-4" style={{ color: '#E8C97A' }} />
              <span>craftsmancricket@gmail.com</span>
            </a>

            <a
              href="tel:+919155190406"
              className="flex items-center gap-2 transition-colors hover:text-[#E8C97A]"
              style={{ color: '#E8DFD3' }}
            >
              <Phone className="w-4 h-4" style={{ color: '#E8C97A' }} />
              <span>+91 91551 90406</span>
            </a>

            <div className="flex items-center gap-2" style={{ color: '#E8DFD3' }}>
              <Globe className="w-4 h-4" style={{ color: '#E8C97A' }} />
              <span>craftsmancricket.com</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest pt-2" style={{ color: '#E8C97A' }}>
            <Shield className="w-4 h-4" />
            100% Authentic Handcrafted Quality Guarantee
          </div>
        </div>

        {/* Quick Links (3 Cols) */}
        <div className="md:col-span-3 space-y-3 text-xs uppercase tracking-wider">
          <h4 className="font-serif-luxury text-sm font-bold mb-4" style={{ color: '#FFFFFF' }}>Explore Collection</h4>
          <ul className="space-y-2.5">
            <li><button onClick={() => onNavigate('home')} className="hover:text-[#E8C97A] transition-colors border-none bg-transparent cursor-pointer" style={{ color: '#D5C7B8' }}>Home</button></li>
            <li><button onClick={() => onNavigate('bats')} className="hover:text-[#E8C97A] transition-colors border-none bg-transparent cursor-pointer" style={{ color: '#D5C7B8' }}>Cricket Bats Collection</button></li>
            <li><button onClick={() => onNavigate('jerseys')} className="hover:text-[#E8C97A] transition-colors border-none bg-transparent cursor-pointer" style={{ color: '#D5C7B8' }}>Custom Cricket Jerseys</button></li>
            <li><button onClick={() => onNavigate('atelier')} className="hover:text-[#E8C97A] transition-colors border-none bg-transparent cursor-pointer" style={{ color: '#D5C7B8' }}>Atelier Bat Studio</button></li>
            <li><button onClick={() => onNavigate('quiz')} className="hover:text-[#E8C97A] transition-colors border-none bg-transparent cursor-pointer" style={{ color: '#D5C7B8' }}>Sizing & Fitting Guide</button></li>
            <li><button onClick={() => onNavigate('about')} className="hover:text-[#E8C97A] transition-colors border-none bg-transparent cursor-pointer" style={{ color: '#D5C7B8' }}>About Craftsman</button></li>
            <li><button onClick={() => onNavigate('contact')} className="hover:text-[#E8C97A] transition-colors border-none bg-transparent cursor-pointer" style={{ color: '#D5C7B8' }}>Contact Atelier</button></li>
          </ul>
        </div>

        {/* Newsletter (4 Cols) */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="font-serif-luxury text-sm font-bold mb-2" style={{ color: '#FFFFFF' }}>The Craftsman Journal</h4>
          <p className="text-xs font-light" style={{ color: '#D5C7B8' }}>
            Subscribe for private invitations to new Grade 1+ cleft drops, custom jersey kits, and exclusive offers across India & globally.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 pt-2">
            <input
              type="email"
              required
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
              style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.2)' }}
              onFocus={(e) => e.target.style.borderColor = '#E8C97A'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl gold-bg-gradient text-white font-bold text-xs uppercase tracking-wider hover:brightness-110 flex items-center justify-center cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Legal */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.12)', color: '#A89888' }}>
        <p>© {new Date().getFullYear()} Craftsman Cricket (craftsmancricket.com). All Rights Reserved.</p>
        <div className="flex items-center gap-4">
          <a href="https://instagram.com/craftsmancricket" target="_blank" rel="noopener noreferrer" className="hover:text-[#E8C97A] transition-colors flex items-center gap-1">
            <InstagramIcon className="w-3.5 h-3.5" style={{ color: '#E8C97A' }} />
            Instagram
          </a>
          <span>•</span>
          <span>Crafted in India for Worldwide Cricketers</span>
        </div>
      </div>
    </footer>
  );
}
