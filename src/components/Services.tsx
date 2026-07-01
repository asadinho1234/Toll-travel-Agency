import React from 'react';
import { motion } from 'motion/react';
import { Plane, Compass, Hotel, FileCheck, MapPin, PhoneCall, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data';

interface ServicesProps {
  onTriggerBooking: (customService: string) => void;
}

export default function Services({ onTriggerBooking }: ServicesProps) {
  
  // Icon helper mapper to resolve string names to Lucide elements
  const getIcon = (name: string) => {
    switch (name) {
      case 'PlaneTakeoff':
        return <Plane className="h-6 w-6 text-primary" />;
      case 'Compass':
        return <Compass className="h-6 w-6 text-primary" />;
      case 'Hotel':
        return <Hotel className="h-6 w-6 text-primary" />;
      case 'FileCheck':
        return <FileCheck className="h-6 w-6 text-primary" />;
      case 'MapPin':
        return <MapPin className="h-6 w-6 text-primary" />;
      case 'PhoneCall':
        return <PhoneCall className="h-6 w-6 text-primary animate-pulse" />;
      default:
        return <Compass className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      
      {/* Background radial gradient decor */}
      <div className="absolute top-0 right-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl text-left">
            <span className="text-xs font-bold text-primary uppercase tracking-widest bg-[#0289d7]/10 px-3 py-1 rounded-full">OUR SERVICES</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black text-accent mt-3 tracking-tight">
              Elite Global Travel Solutions Tailored For Your Comfort
            </h3>
            <p className="text-sm text-neutral-500 mt-3 font-medium">
              From business trips to family honeymoons, TOL Travel Agency covers every line of logistics. Our direct contracts with major airlines and premium hotel chains guarantee competitive prices and verified support.
            </p>
          </div>
          <button
            onClick={() => onTriggerBooking('Custom Consultation')}
            className="rounded-xl border border-[#042957]/15 hover:border-primary text-accent hover:text-primary px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors self-start md:self-auto flex items-center gap-1.5"
            id="all-services-consult-btn"
          >
            Request Custom Consultation <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative rounded-2xl border border-neutral-100 bg-neutral-50/45 p-6 hover:bg-white hover:shadow-xl hover:border-neutral-200 transition-all duration-300 flex flex-col justify-between text-left"
            >
              <div>
                {/* Icon Circle */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <div className="group-hover:text-white transition-colors">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                <h4 className="font-display text-lg font-bold text-accent group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                
                <p className="text-xs text-neutral-500 mt-2.5 leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>

              {/* Action trigger Inside Card */}
              <div className="mt-6 pt-4 border-t border-neutral-100/50 flex justify-between items-center">
                <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">TOL certified service</span>
                <button
                  onClick={() => onTriggerBooking(service.title)}
                  className="text-xs font-bold text-primary hover:text-accent transition-colors flex items-center gap-1"
                >
                  Book Service →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Interactive Callout Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#042957] to-[#0289d7] text-white p-8 shadow-xl text-left relative overflow-hidden">
          {/* Decorative globe graphic backing */}
          <div className="absolute right-0 bottom-0 top-0 opacity-10 w-1/2 pointer-events-none">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M10 50h80 M50 10v80 M20 30c20 20 40 20 60 0 M20 70c20-20 40-20 60 0" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <div className="max-w-2xl space-y-4">
            <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold tracking-widest uppercase">IMMIGRATION & VISA DEPT</span>
            <h4 className="font-display text-2xl font-bold">Comprehensive Tourist & Business Visa Assistance</h4>
            <p className="text-xs text-neutral-200 leading-relaxed max-w-xl">
              Are visa applications keeping you from traveling? TOL Travel Agency operates a dedicated visa assistance department to review your documents and coordinate filings for Turkey, Schengen states, Gulf Cooperation Council (UAE, Saudi Arabia), and East Africa, securing up to 98% approval speeds.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="tel:+252617059855"
                className="rounded-xl bg-white text-accent hover:bg-neutral-100 px-6 py-3 text-xs font-bold text-center transition-colors"
              >
                📞 Speak to Visa Officer (+252617059855)
              </a>
              <button
                onClick={() => onTriggerBooking('Visa Assistance Service')}
                className="rounded-xl bg-[#042957] hover:bg-accent border border-white/10 px-6 py-3 text-xs font-bold text-center transition-colors"
              >
                Inquire Visa Online
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
