import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, PhoneCall, Calendar, Navigation } from 'lucide-react';

interface NavbarProps {
  onTriggerBooking: () => void;
}

export default function Navbar({ onTriggerBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Handle active state highlights during scroll
      const sections = ['home', 'about', 'services', 'destinations', 'why-choose-us', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', target: 'home' },
    { label: 'About us', target: 'about' },
    { label: 'Services', target: 'services' },
    { label: 'Destinations', target: 'destinations' },
    { label: 'Why Choose Us', target: 'why-choose-us' },
    { label: 'Contact', target: 'contact' }
  ];

  const handleScrollTo = (targetId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-bg/90 backdrop-blur-md shadow-md border-b border-neutral-100 py-3'
            : 'bg-transparent py-5'
        }`}
        id="app-navbar"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Elegant SVG Logo (rendered precisely from user uploaded logo) */}
            <button
              onClick={() => handleScrollTo('home')}
              className="flex items-center gap-3 text-left focus:outline-none group"
              id="logo-brand-btn"
            >
              <div className="relative h-12 w-12 flex-shrink-0 transition-transform duration-500 group-hover:rotate-6">
                {/* Embedded High Fidelity Re-creation of Logo Globe + Airplane */}
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  {/* Globe circle background */}
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#042957" strokeWidth="2" strokeDasharray="3,3" />
                  <circle cx="45" cy="45" r="28" fill="#042957" fillOpacity="0.08" />
                  {/* Globe continents stylized */}
                  <path d="M28 40c2-5 8-5 10-2s4 5 1 8-7 4-11-2c0 0 0-4 0-4z" fill="#042957" opacity="0.8" />
                  <path d="M48 30c5-3 10-1 12 4s-2 10-7 8-7-8-5-12z" fill="#0289d7" opacity="0.9" />
                  <path d="M42 55c3 0 8 5 6 9s-8 4-9-1 0-8 3-8z" fill="#042957" opacity="0.7" />
                  {/* Curved swoosh */}
                  <path d="M15 65C25 80 45 82 62 70" fill="none" stroke="#0289d7" strokeWidth="3" strokeLinecap="round" />
                  <path d="M18 55C30 75 58 75 75 55" fill="none" stroke="#042957" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Flying jet */}
                  <g transform="translate(62, 38) rotate(-25)">
                    <path d="M-10 -2 L0 -4 L6 0 L-2 4 L-10 2" fill="#042957" />
                    <path d="M-6 -2 L0 -15 L2 -15 L-2 -2" fill="#0289d7" />
                    <path d="M-6 2 L0 15 L2 15 L-2 2" fill="#0289d7" />
                    <circle cx="2" cy="0" r="1.5" fill="#042957" />
                  </g>
                  {/* Big stylized letters 'TT' in the center-left corner */}
                  <path d="M22 68 H38 M30 68 V80" stroke="#042957" strokeWidth="4" strokeLinecap="round" />
                  <path d="M30 68 H45 M38 68 V80" stroke="#0289d7" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>

              <div>
                <h1 className="font-display text-base font-extrabold tracking-tight text-accent flex flex-col leading-none">
                  <span className="text-primary font-black tracking-widest text-lg">TOL</span>
                  <span className="text-[10px] tracking-widest text-[#042957]">TRAVEL AGENCY</span>
                </h1>
                <span className="text-[7px] text-neutral-400 font-bold uppercase tracking-widest block leading-none mt-0.5">Explore • Discover • Experience</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1.5 bg-neutral-100/50 p-1.5 rounded-full border border-neutral-200/50 backdrop-blur-sm">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => handleScrollTo(link.target)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    activeSection === link.target
                      ? 'bg-primary text-white shadow-sm font-bold'
                      : 'text-[#042957] hover:bg-neutral-200/60'
                  }`}
                  id={`nav-link-${link.target}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Action CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Phone call CTA with somatic styling */}
              <a
                href="tel:+252617059855"
                className="flex items-center gap-2 rounded-xl bg-accent/5 border border-accent/10 px-3.5 py-2 text-xs font-bold text-accent hover:bg-accent/10 transition-all font-mono"
                id="tel-navbar-link"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent text-white animate-pulse">
                  <PhoneCall className="h-3 w-3" />
                </div>
                <span>+252 617 059 855</span>
              </a>

              <button
                onClick={onTriggerBooking}
                className="rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-primary/25 hover:bg-primary/90 transition-all flex items-center gap-1.5"
                id="book-navbar-btn"
              >
                <Calendar className="h-3.5 w-3.5" /> Book Now
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href="tel:+252617059855"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white"
                title="Call TOL Travel Agency"
              >
                <PhoneCall className="h-4 w-4" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="rounded-xl border border-neutral-300 p-2 text-accent hover:bg-neutral-50 transition-colors"
                id="hamburger-btn"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[70px] left-0 right-0 z-30 bg-white border-b border-neutral-200 shadow-xl overflow-hidden md:hidden"
            id="mobile-drawer"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.target}
                    onClick={() => handleScrollTo(link.target)}
                    className={`p-3 text-left rounded-xl text-xs font-bold border transition-all ${
                      activeSection === link.target
                        ? 'bg-primary/5 border-primary text-primary'
                        : 'border-neutral-100 hover:bg-neutral-50 text-accent'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="border-t border-neutral-100 pt-4 space-y-2.5">
                <a
                  href="tel:+252617059855"
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-accent p-3.5 text-xs font-bold text-white tracking-wider font-mono shadow-md"
                >
                  <PhoneCall className="h-4 w-4" /> Call: +252 617 059 855
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onTriggerBooking();
                  }}
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary p-3.5 text-xs font-bold text-white tracking-wider shadow-md"
                >
                  <Calendar className="h-4 w-4" /> Book Now Proposal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
