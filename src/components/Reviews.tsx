import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star, Sparkles } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-neutral-50 relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#0289d7]/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">TRAVELER TESTIMONIALS</span>
          <h3 className="font-display text-3xl sm:text-4xl font-black text-accent mt-3 tracking-tight">
            Memorable Travels shared by TOL Explorer Community
          </h3>
          <p className="text-sm text-neutral-500 mt-3 font-medium">
            Read authentic reviews written by certified families, adventurers, and couples who turned their dream escapes into reality with our agency.
          </p>
        </div>

        {/* Reviews Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm hover:shadow-xl hover:border-neutral-200 transition-all duration-300 flex flex-col justify-between text-left"
            >
              {/* Floating quote bubble icon background */}
              <div className="absolute top-6 right-6 text-neutral-100 group-hover:text-primary/10 transition-colors">
                <Quote className="h-10 w-10 fill-current" />
              </div>

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Message content */}
                <p className="text-xs sm:text-sm text-neutral-600 italic leading-relaxed font-medium relative z-10">
                  "{review.content}"
                </p>
              </div>

              {/* Reviewer Meta card */}
              <div className="mt-8 pt-5 border-t border-neutral-100 flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="h-11 w-11 rounded-full object-cover border-2 border-primary/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="text-xs font-bold text-accent">{review.author}</h5>
                  <p className="text-[10px] text-neutral-400 font-bold">{review.location}</p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Live Stat Banner below reviews */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white border border-neutral-150 p-4 rounded-3xl shadow-sm text-xs font-bold text-accent">
            <span className="flex items-center gap-1.5 text-primary">
              <Sparkles className="h-4 w-4" /> Rated 4.9 out of 5 stars
            </span>
            <span className="hidden sm:inline text-neutral-300">|</span>
            <span className="text-neutral-500 font-semibold">Based on 2,500+ organic Google Maps and WhatsApp testimonials</span>
          </div>
        </div>

      </div>
    </section>
  );
}
