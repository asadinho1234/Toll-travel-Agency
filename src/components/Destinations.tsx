import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Star, Calendar, ArrowRight, X, Heart, SlidersHorizontal } from 'lucide-react';
import { DESTINATIONS } from '../data';
import { Destination } from '../types';

interface DestinationsProps {
  onTriggerBooking: (destinationName: string) => void;
}

export default function Destinations({ onTriggerBooking }: DestinationsProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Beach' | 'Historical' | 'Adventure' | 'Nature' | 'City'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const categories: ('All' | 'Beach' | 'Historical' | 'Adventure' | 'Nature' | 'City')[] = [
    'All', 'Beach', 'Historical', 'Adventure', 'Nature', 'City'
  ];

  const handleFavoriteToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter(fId => fId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Filtered list
  const filteredDestinations = DESTINATIONS.filter((dest) => {
    const matchesCategory = selectedCategory === 'All' || dest.category === selectedCategory;
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dest.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dest.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="destinations" className="py-20 bg-neutral-50 relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">POPULAR DESTINATIONS</span>
          <h3 className="font-display text-3xl sm:text-4xl font-black text-accent mt-3 tracking-tight">
            Curated Global Voyages Selected Just For You
          </h3>
          <p className="text-sm text-neutral-500 mt-3 font-medium">
            Explore the world with TOL Travel. Our packages are crafted to match your desires, featuring direct flight arrangements, premium hotel accommodations, and guided local experiences.
          </p>
        </div>

        {/* Filter controls row */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 bg-white p-4 rounded-3xl border border-neutral-100 shadow-sm">
          
          {/* Category tabs */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#042957] text-white'
                    : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600'
                }`}
              >
                {cat === 'All' ? '🌐 All Wonders' : cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search destination, country or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 pl-10 pr-4 py-2.5 text-xs text-accent placeholder-neutral-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-accent"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredDestinations.map((dest, idx) => {
              const isFavorite = favorites.includes(dest.id);
              return (
                <motion.div
                  key={dest.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl hover:border-neutral-200 transition-all duration-300 flex flex-col justify-between"
                >
                  
                  {/* Card Media Header */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Tags row */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                      <span className="bg-white/80 backdrop-blur-sm text-accent text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                        {dest.category}
                      </span>
                    </div>

                    {/* Favorite Heart trigger */}
                    <button
                      onClick={(e) => handleFavoriteToggle(dest.id, e)}
                      className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center text-rose-500 hover:bg-white hover:scale-110 transition-all shadow-sm"
                      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Heart className={`h-4.5 w-4.5 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-neutral-600'}`} />
                    </button>

                    {/* Price stamp overlay */}
                    <div className="absolute bottom-3 right-3 bg-accent text-white px-3 py-1.5 rounded-xl font-display font-bold text-xs shadow-md">
                      ${dest.price} <span className="text-[9px] font-normal text-neutral-300">/ pax</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between text-left">
                    <div className="space-y-2">
                      <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-primary" /> {dest.location}
                      </p>
                      
                      <h4 className="font-display text-base font-bold text-accent group-hover:text-primary transition-colors line-clamp-1">
                        {dest.name}
                      </h4>

                      <p className="text-[11px] text-neutral-500 line-clamp-2 leading-relaxed">
                        {dest.description}
                      </p>

                      {/* Ratings & Durations */}
                      <div className="flex items-center justify-between border-t border-b border-neutral-100 py-2 mt-2.5">
                        <div className="flex items-center gap-1 text-xs">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span className="font-bold text-accent">{dest.rating}</span>
                          <span className="text-[9px] text-neutral-400">({dest.reviewsCount} reviews)</span>
                        </div>
                        <div className="text-[10px] text-neutral-500 font-semibold flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-primary" /> {dest.duration}
                        </div>
                      </div>

                      {/* Highlights checklist */}
                      <div className="pt-2">
                        <p className="text-[9px] font-extrabold uppercase tracking-wider text-accent mb-1">Trip Highlights</p>
                        <div className="space-y-0.5">
                          {dest.highlights.slice(0, 2).map((highlight, index) => (
                            <p key={index} className="text-[10px] text-neutral-600 flex items-center gap-1 truncate font-medium">
                              <span className="h-1 w-1 rounded-full bg-primary flex-shrink-0" /> {highlight}
                            </p>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* CTA Book Button */}
                    <div className="mt-5 pt-3 border-t border-neutral-100">
                      <button
                        onClick={() => onTriggerBooking(dest.name)}
                        className="w-full rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-white py-2.5 text-xs font-bold transition-all flex items-center justify-center gap-1 group"
                      >
                        Book This Trip Now <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Fallback Empty state */}
          {filteredDestinations.length === 0 && (
            <div className="col-span-full text-center py-12 bg-white rounded-3xl border border-neutral-100 shadow-sm">
              <MapPin className="h-10 w-10 text-neutral-300 mx-auto mb-2 animate-bounce" />
              <h4 className="font-display font-semibold text-accent text-sm">No Wonders Match Your Search</h4>
              <p className="text-xs text-neutral-500 mt-1">Try resetting the category filter or searching for broad terms like "Beach" or "Historical".</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="rounded-xl bg-primary text-white text-xs px-4 py-2 font-bold mt-4"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
