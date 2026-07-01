import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, ShieldCheck, Map, Sliders, CheckCircle, Award } from 'lucide-react';
import { WHY_CHOOSE_US_POINTS } from '../data';

export default function WhyChooseUs() {
  
  const getIcon = (name: string) => {
    switch (name) {
      case 'DollarSign':
        return <DollarSign className="h-5 w-5 text-emerald-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="h-5 w-5 text-blue-600" />;
      case 'Map':
        return <Map className="h-5 w-5 text-indigo-600" />;
      case 'Sliders':
        return <Sliders className="h-5 w-5 text-amber-600" />;
      default:
        return <CheckCircle className="h-5 w-5 text-primary" />;
    }
  };

  const getColorClasses = (name: string) => {
    switch (name) {
      case 'DollarSign':
        return 'bg-emerald-50 border-emerald-100 text-emerald-600';
      case 'ShieldCheck':
        return 'bg-blue-50 border-blue-100 text-blue-600';
      case 'Map':
        return 'bg-indigo-50 border-indigo-100 text-indigo-600';
      case 'Sliders':
        return 'bg-amber-50 border-amber-100 text-amber-600';
      default:
        return 'bg-primary/5 border-primary/10 text-primary';
    }
  };

  return (
    <section id="why-choose-us" className="py-20 bg-white relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-10 right-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl -z-10" />
      <div className="absolute bottom-10 left-0 h-80 w-80 rounded-full bg-accent/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-[#0289d7]/10 px-3 py-1 rounded-full">WHY BOOK WITH US</span>
          <h3 className="font-display text-3xl sm:text-4xl font-black text-accent mt-3 tracking-tight">
            Setting the Benchmark for Care and Excellence
          </h3>
          <p className="text-sm text-neutral-500 mt-3 font-medium">
            TOL Travel Agency makes globetrotting straightforward. We oversee all details with direct airline contracts, elite hotels, secure transfers, and 24/7 dedicated travel support.
          </p>
        </div>

        {/* Info Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: List of points (Col 7) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            {WHY_CHOOSE_US_POINTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-neutral-100 bg-neutral-50/50 p-6 hover:bg-white hover:shadow-lg hover:border-neutral-200 transition-all duration-300"
              >
                {/* Icon wrapper */}
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl border p-2 mb-4 ${getColorClasses(item.iconName)}`}>
                  {getIcon(item.iconName)}
                </div>

                <h4 className="font-display text-base font-bold text-accent">
                  {item.title}
                </h4>
                
                <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Visual highlights panel (Col 5) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-gradient-to-br from-[#042957] to-[#0289d7] text-white p-8 text-left shadow-xl relative overflow-hidden"
            >
              {/* Overlay graphic shape */}
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-12 translate-y-12">
                <Award className="h-64 w-64" />
              </div>

              <div className="space-y-6 relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 border border-white/25">
                  <Award className="h-6 w-6 text-yellow-300" />
                </div>

                <h4 className="font-display text-2xl font-black">Somalia's Premier Certified Travel Coordinator</h4>
                
                <p className="text-xs text-neutral-200 leading-relaxed">
                  Over the past 8+ years, TOL Travel Agency has solidified its position as a certified global ticketing agent and tourism leader. Our close operational relations with flight providers and international hoteliers ensure our clients secure first-tier priority, room upgrades, and easy transit rescheduling.
                </p>

                <div className="space-y-3.5 border-t border-white/10 pt-6 text-xs text-neutral-100 font-medium">
                  <div className="flex items-center gap-3">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-yellow-300">✓</span>
                    <span>Direct API ticketing with 80+ global airlines</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-yellow-300">✓</span>
                    <span>Authorized tourist visa consultant for Gulf, Turkey & EU</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-yellow-300">✓</span>
                    <span>Comprehensive travel health insurance packages available</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="tel:+252617059855"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-yellow-300 hover:text-white transition-colors"
                  >
                    📞 Speak directly to our agency manager now →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
