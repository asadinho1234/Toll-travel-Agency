import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Compass, Heart, ArrowUp } from 'lucide-react';

interface FooterProps {
  onScrollView: (targetId: string) => void;
}

export default function Footer({ onScrollView }: FooterProps) {
  
  const quickLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About us', target: 'about' },
    { label: 'Services', target: 'services' },
    { label: 'Destinations', target: 'destinations' },
    { label: 'Why Choose Us', target: 'why-choose-us' },
    { label: 'Contact', target: 'contact' }
  ];

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-accent text-white border-t border-white/10 relative overflow-hidden" id="app-footer">
      
      {/* Visual top trim line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#0289d7] to-[#042957]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 text-left">
          
          {/* Col 1: Logo & Tagline (Col 4) */}
          <div className="md:col-span-4 space-y-5">
            <button
              onClick={() => onScrollView('home')}
              className="flex items-center gap-2 text-left focus:outline-none group"
            >
              <div className="h-10 w-10 relative flex-shrink-0">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#0289d7" strokeWidth="2.5" />
                  <path d="M15 65C25 80 45 82 62 70" fill="none" stroke="#0289d7" strokeWidth="3" strokeLinecap="round" />
                  <path d="M18 55C30 75 58 75 75 55" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
                  <g transform="translate(62, 38) rotate(-25)">
                    <path d="M-10 -2 L0 -4 L6 0 L-2 4 L-10 2" fill="#fff" />
                  </g>
                </svg>
              </div>
              <div>
                <h3 className="font-display text-lg font-black tracking-widest text-primary leading-none">TOL TRAVEL</h3>
                <span className="text-[8px] text-neutral-300 font-bold tracking-widest uppercase block leading-none mt-1">Explore • Discover • Experience</span>
              </div>
            </button>

            <p className="text-xs text-neutral-300 leading-relaxed max-w-sm">
              Your trusted partner for unforgettable journeys and travel experiences. Discover the world — one trip at a time. We specialize in certified flight booking, custom packages, and rapid visa approvals.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3">
              <a href="#" className="h-8 w-8 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center text-white" title="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center text-white" title="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-white/10 hover:bg-primary transition-colors flex items-center justify-center text-white" title="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (Col 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-primary border-b border-white/10 pb-2">Quick Navigation</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.target}>
                  <button
                    onClick={() => onScrollView(link.target)}
                    className="text-xs text-neutral-300 hover:text-primary hover:translate-x-1 transition-all duration-200"
                  >
                    • {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular packages (Col 2) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-primary border-b border-white/10 pb-2">Featured Excursions</h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>• Maldives Escape</li>
              <li>• Cappadocia Hot Balloon</li>
              <li>• Zanzibar Spice Shore</li>
              <li>• Mogadishu Coastal</li>
              <li>• Maasai Mara Safari</li>
            </ul>
          </div>

          {/* Col 4: Contact links (Col 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-widest text-primary border-b border-white/10 pb-2">Inquiries & Support</h4>
            
            <div className="space-y-3.5 text-xs text-neutral-300">
              <a href="tel:+252617059855" className="flex items-center gap-2.5 hover:text-primary transition-colors font-mono">
                <Phone className="h-4 w-4 text-primary" /> +252 617 059 855
              </a>
              <a href="mailto:support@toltravel.com" className="flex items-center gap-2.5 hover:text-primary transition-colors">
                <Mail className="h-4 w-4 text-primary" /> support@toltravel.com
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>Liido Coast Boulevard, Block 4B, Mogadishu, Somalia</span>
              </div>
            </div>

            {/* Quick security notice */}
            <div className="rounded-xl bg-white/5 p-3 text-[10px] text-neutral-300 border border-white/10 leading-relaxed">
              Licensed and verified by the Federal Ministry of Aviation & Travel Tourism. License ID: TOL-A-901.
            </div>
          </div>

        </div>

        {/* Bottom row copyrights */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} TOL Travel Agency. All rights reserved. Created with absolute trust • 2026</p>
          <div className="flex items-center gap-4">
            <button onClick={handleBackToTop} className="flex items-center gap-1 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/10">
              Back to Top <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
