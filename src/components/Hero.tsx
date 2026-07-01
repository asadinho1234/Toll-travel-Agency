import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Compass, ArrowDown, Sparkles, Star, Users, MapPin } from 'lucide-react';
import heroBannerImg from '../assets/images/hero_travel_banner_1782920613623.jpg';

interface HeroProps {
  onTriggerBooking: () => void;
  onScrollView: (targetId: string) => void;
}

export default function Hero({ onTriggerBooking, onScrollView }: HeroProps) {
  const stats = [
    { value: '5000+', label: 'Happy Travelers', desc: 'Memories created worldwide' },
    { value: '30+', label: 'Destinations', desc: 'Handpicked custom tours' },
    { value: '8+', label: 'Years Experience', desc: 'Of trusted premium service' }
  ];

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden bg-[#fefdfe]">
      
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-accent/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content (Col 6) */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0289d7]/10 px-4 py-1.5 text-xs font-bold text-primary"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>YOUR JOURNEY BEGINS HERE</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-accent tracking-tight leading-tight"
              >
                Explore the World <br />
                <span className="text-primary relative inline-block">
                  with TOL TRAVEL
                  <span className="absolute left-0 bottom-1.5 h-2 w-full bg-[#0289d7]/15 -z-10 rounded" />
                </span> <br />
                AGENCY
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm sm:text-base text-neutral-600 max-w-lg leading-relaxed font-medium"
              >
                Your trusted partner for unforgettable journeys and travel experiences. Discover the world — one trip at a time. Secure verified flight booking, premium hotel reservations, and customized itineraries designed by global experts.
              </motion.p>
            </div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={onTriggerBooking}
                className="rounded-2xl bg-primary hover:bg-primary/95 text-white px-8 py-4 font-extrabold tracking-wide text-xs uppercase shadow-xl shadow-primary/25 transition-all flex items-center gap-2 group"
                id="hero-book-btn"
              >
                <span>✈️ Book Now</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>

              <button
                onClick={() => onScrollView('destinations')}
                className="rounded-2xl border border-neutral-300 bg-white hover:border-neutral-400 text-accent px-8 py-4 font-bold tracking-wide text-xs uppercase transition-all flex items-center gap-2"
                id="hero-view-dest-btn"
              >
                <span>🌍 View Destinations</span>
              </button>
            </motion.div>

            {/* High Quality Trusted Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-6 border-t border-neutral-100 pt-6"
            >
              <div className="flex -space-x-2.5">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://images.unsplash.com/photo-${i === 1 ? '1500648767791-00dcc994a43e' : i === 2 ? '1494790108377-be9c29b29330' : i === 3 ? '1507003211169-0a1dd7228f2d' : '1534528741775-53994a69daeb'}?auto=format&fit=crop&q=80&w=64`}
                    alt="Traveler avatar"
                    className="h-8 w-8 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-accent ml-1">4.9/5</span>
                </div>
                <p className="text-[11px] text-neutral-500 font-medium">Rated by 2,000+ certified customers online</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Frame and floating stat cards (Col 6) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative w-full max-w-md aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white"
            >
              {/* Main Generated Image banner */}
              <img
                src={heroBannerImg}
                alt="Beautiful travel destinations world"
                className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/45 to-transparent pointer-events-none" />

              {/* Decorative Floating Label inside Image */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 text-white flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                  <Compass className="h-5 w-5 animate-spin-slow" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-200 uppercase tracking-widest leading-none">NOW IN SEASON</p>
                  <p className="text-xs font-bold mt-0.5 leading-tight">Cappadocia Baloon Flights & Maldives Villa Escapes</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Grid items on sides */}
            <div className="absolute -top-6 -left-6 h-12 w-12 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-500 animate-pulse hidden sm:flex">
              <Star className="h-5 w-5 fill-yellow-400" />
            </div>
            <div className="absolute -bottom-6 -right-6 h-14 w-14 rounded-2xl bg-[#0289d7]/10 border border-[#0289d7]/20 flex items-center justify-center text-primary animate-bounce hidden sm:flex">
              <Users className="h-6 w-6" />
            </div>
          </div>

        </div>

        {/* Counter Stats Section */}
        <div className="mt-16 border-t border-neutral-100 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl border border-neutral-100 bg-white p-5 text-center shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Accent strip */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
                <h4 className="font-display text-3xl font-black text-accent">{stat.value}</h4>
                <p className="text-xs font-bold text-primary mt-0.5 uppercase tracking-wider">{stat.label}</p>
                <p className="text-[11px] text-neutral-500 mt-0.5">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating scroll indicator */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => onScrollView('about')}
            className="rounded-full bg-neutral-100 border border-neutral-200 hover:bg-neutral-200 p-2 text-accent transition-colors animate-bounce"
            title="Scroll Down"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
