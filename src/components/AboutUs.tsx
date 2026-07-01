import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Compass, Heart, Users, MapPin, Award } from 'lucide-react';

export default function AboutUs() {
  const values = [
    {
      title: 'Customer-First Safety',
      desc: 'Your safety is our absolute priority. We coordinate directly with certified global airlines and boutique hotels to guarantee stress-free transit.',
      icon: ShieldCheck,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100'
    },
    {
      title: 'Unmatched Customization',
      desc: 'No cookie-cutter packages. We hand-craft custom routes and find hidden gems tailored directly to your personal budget and timeline.',
      icon: Compass,
      color: 'text-primary bg-primary/5 border-primary/10'
    },
    {
      title: 'Deep Local Integrity',
      desc: 'We cultivate deep friendships with local tour operators and experienced guides, supporting local coastal and mountain communities.',
      icon: Heart,
      color: 'text-rose-600 bg-rose-50 border-rose-100'
    }
  ];

  return (
    <section id="about" className="py-20 bg-neutral-50 relative overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-1/2 left-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Group */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">WHO WE ARE</span>
          <h3 className="font-display text-3xl sm:text-4xl font-black text-accent mt-3 tracking-tight">
            Pioneering Unforgettable Globetrotting Experiences
          </h3>
          <p className="text-sm text-neutral-500 mt-3 max-w-xl mx-auto font-medium">
            TOL Travel Agency is your trusted global tour coordinator. We make transit, visa applications, and hotel booking seamless so you can focus entirely on creating memories.
          </p>
        </div>

        {/* Content split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Beautiful brand graphics (Col 5) */}
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="rounded-3xl overflow-hidden shadow-md border-2 border-white aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=400"
                    alt="Planning trip"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#042957] to-primary p-4 text-white text-center shadow-md">
                  <Award className="h-6 w-6 mx-auto mb-1 text-yellow-300" />
                  <p className="font-display font-bold text-lg">100%</p>
                  <p className="text-[9px] text-neutral-300 uppercase tracking-wider font-bold">Secure Escrow</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-4 pt-8"
              >
                <div className="rounded-2xl bg-white p-4 border border-neutral-100 shadow-sm text-center">
                  <Users className="h-6 w-6 text-primary mx-auto mb-1" />
                  <p className="font-display font-bold text-lg text-accent">5000+</p>
                  <p className="text-[9px] text-neutral-500 uppercase tracking-wider font-bold">Happy Clients</p>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-md border-2 border-white aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=400"
                    alt="Travel destination nature"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </div>
            
            {/* Visual floating coordinate stamp */}
            <div className="absolute -bottom-4 right-4 bg-white px-3.5 py-2 rounded-xl border border-neutral-100 shadow-lg flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-[10px] font-mono font-bold text-accent">HQ: MOGADISHU, SOMALIA</span>
            </div>
          </div>

          {/* Right: Text and values list (Col 7) */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="space-y-4 text-left">
              <h4 className="font-display text-2xl font-bold text-accent">Our 8-Year Legacy of Trusted Travel Excellence</h4>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-medium">
                Established over 8 years ago with a dream to connect travelers to the world's most breathtaking marvels, <strong>TOL Travel Agency</strong> has grown to become Somalia's and East Africa's most trusted travel agency. We combine cutting-edge itinerary technologies with personal, warm, localized care. 
              </p>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-medium">
                Whether you seek the tranquil waters of the Maldives, the whimsical fairy chimneys of Cappadocia, or a custom game drive safari across the savannah of Maasai Mara, we oversee every line of details. Let us manage the complicated visa filings, ticket updates, and hotel room deposits.
              </p>
            </div>

            {/* Core Values row list */}
            <div className="space-y-3.5 text-left">
              <h5 className="text-xs font-extrabold text-accent uppercase tracking-wider border-b border-neutral-200 pb-2">OUR CORE VALUE PROPOSITIONS</h5>
              <div className="grid grid-cols-1 gap-4">
                {values.map((v) => {
                  const IconComponent = v.icon;
                  return (
                    <div key={v.title} className="flex gap-4 p-4 rounded-2xl bg-white border border-neutral-100 shadow-sm">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl border p-2 flex-shrink-0 ${v.color}`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h6 className="text-sm font-bold text-accent">{v.title}</h6>
                        <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{v.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
