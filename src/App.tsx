/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Destinations from './components/Destinations';
import WhyChooseUs from './components/WhyChooseUs';
import TravelPlanner from './components/TravelPlanner';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookModal from './components/BookModal';

export default function App() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [preSelectedDest, setPreSelectedDest] = useState<string | undefined>(undefined);

  const handleTriggerBooking = (destinationName?: string) => {
    setPreSelectedDest(destinationName);
    setIsBookModalOpen(true);
  };

  const handleScrollView = (targetId: string) => {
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
    <div className="relative min-h-screen bg-brand-bg text-[#042957] font-sans selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      
      {/* Navbar layer */}
      <Navbar onTriggerBooking={() => handleTriggerBooking()} />

      {/* Main Body Folds */}
      <main>
        {/* Home fold */}
        <Hero 
          onTriggerBooking={() => handleTriggerBooking()} 
          onScrollView={handleScrollView} 
        />

        {/* About fold */}
        <AboutUs />

        {/* Services fold */}
        <Services onTriggerBooking={(serviceTitle) => handleTriggerBooking(serviceTitle)} />

        {/* Destinations fold */}
        <Destinations onTriggerBooking={(destName) => handleTriggerBooking(destName)} />

        {/* Why Choose Us fold */}
        <WhyChooseUs />

        {/* Dynamic Cost Estimator & Itinerary Planner (Interactivity enhancer) */}
        <section className="py-20 bg-neutral-100/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">PLAN YOUR TRIP</span>
              <h3 className="font-display text-3xl font-black text-accent mt-3">Ready to Map Out Your Dream Vacation?</h3>
              <p className="text-sm text-neutral-500 mt-2 font-medium">Use our smart estimator below to calculate cost expectations and build custom day-by-day itineraries instantly.</p>
            </div>
            <TravelPlanner onTriggerBooking={(customPlanName) => handleTriggerBooking(customPlanName)} />
          </div>
        </section>

        {/* Reviews Testimonials fold */}
        <Reviews />

        {/* Contact and Inquiry fold */}
        <Contact />
      </main>

      {/* Footer block */}
      <Footer onScrollView={handleScrollView} />

      {/* Multi-step Booking Ticket modal */}
      <BookModal 
        isOpen={isBookModalOpen} 
        onClose={() => setIsBookModalOpen(false)} 
        preSelectedDestinationName={preSelectedDest} 
      />

    </div>
  );
}
