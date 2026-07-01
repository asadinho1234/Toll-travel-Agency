import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Phone, Mail, User, Info, Check, Sparkles, MapPin, Ticket } from 'lucide-react';
import { DESTINATIONS } from '../data';
import { Booking } from '../types';

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedDestinationName?: string;
}

export default function BookModal({ isOpen, onClose, preSelectedDestinationName }: BookModalProps) {
  const [step, setStep] = useState(1);
  const [selectedDestId, setSelectedDestId] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+252');
  const [email, setEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);

  // Set pre-selected destination if provided
  useEffect(() => {
    if (preSelectedDestinationName) {
      const found = DESTINATIONS.find(d => d.name === preSelectedDestinationName);
      if (found) {
        setSelectedDestId(found.id);
      }
    } else if (DESTINATIONS.length > 0 && !selectedDestId) {
      setSelectedDestId(DESTINATIONS[0].id);
    }
  }, [preSelectedDestinationName, isOpen]);

  const selectedDestination = DESTINATIONS.find(d => d.id === selectedDestId);
  const pricePerPerson = selectedDestination ? selectedDestination.price : 0;
  const totalCost = pricePerPerson * guests;

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!selectedDestId) errs.destination = 'Please select a destination';
    if (!travelDate) errs.date = 'Please choose a travel date';
    if (guests < 1) errs.guests = 'Must have at least 1 traveler';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!phone.trim() || phone === '+252') errs.phone = 'Valid phone number is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Valid email address is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;

    // Simulate creation of a real booking receipt
    const newBooking: Booking = {
      id: `TOL-${Math.floor(100000 + Math.random() * 900000)}`,
      destinationId: selectedDestId,
      destinationName: selectedDestination ? selectedDestination.name : 'Custom Plan',
      customerName: name,
      phone: phone,
      email: email,
      date: travelDate,
      travelers: guests,
      status: 'confirmed',
      totalCost: totalCost,
      specialRequests: specialRequests
    };

    setCompletedBooking(newBooking);
    setStep(3);
  };

  const resetForm = () => {
    setStep(1);
    setTravelDate('');
    setGuests(1);
    setName('');
    setPhone('+252');
    setEmail('');
    setSpecialRequests('');
    setCompletedBooking(null);
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-accent/60 backdrop-blur-sm"
          id="book-modal-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl z-10"
          id="book-modal-content"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-100 bg-accent px-6 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/20 p-2 text-primary">
                <Ticket className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold leading-tight">Book Your Unforgettable Trip</h3>
                <p className="text-xs text-neutral-300">TOL Travel Agency • Your Trusted Partner</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="rounded-full p-1.5 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
              id="close-modal-btn"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Stepper Progress bar */}
          {step <= 2 && (
            <div className="flex items-center justify-between bg-neutral-50 px-8 py-3 border-b border-neutral-100 text-xs text-neutral-500 font-medium">
              <div className="flex items-center gap-2">
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${step >= 1 ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-600'}`}>1</span>
                <span className={step === 1 ? 'font-semibold text-accent' : ''}>Trip Details</span>
              </div>
              <div className="h-[2px] flex-1 mx-4 bg-neutral-200">
                <div className={`h-full bg-primary transition-all duration-300`} style={{ width: step === 1 ? '50%' : '100%' }} />
              </div>
              <div className="flex items-center gap-2">
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${step >= 2 ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-600'}`}>2</span>
                <span className={step === 2 ? 'font-semibold text-accent' : ''}>Passenger Information</span>
              </div>
            </div>
          )}

          {/* Body Content */}
          <div className="p-6 md:p-8 max-h-[75vh] overflow-y-auto">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-accent mb-2">1. Select Travel Destination</label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 max-h-[160px] overflow-y-auto pr-1 border border-neutral-200 rounded-xl p-2 bg-neutral-50">
                    {DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => {
                          setSelectedDestId(dest.id);
                          setErrors({ ...errors, destination: '' });
                        }}
                        className={`flex items-center gap-3 rounded-lg border p-3 text-left transition-all ${
                          selectedDestId === dest.id
                            ? 'border-primary bg-primary/5 shadow-sm'
                            : 'border-neutral-200 bg-white hover:border-neutral-300'
                        }`}
                      >
                        <img
                          src={dest.image}
                          alt={dest.name}
                          className="h-10 w-10 rounded-md object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="overflow-hidden">
                          <p className="truncate text-xs font-semibold text-accent">{dest.name}</p>
                          <p className="text-[10px] text-neutral-500 flex items-center gap-1">
                            <MapPin className="h-2.5 w-2.5" /> {dest.location}
                          </p>
                          <p className="text-[11px] font-bold text-primary mt-0.5">${dest.price} <span className="text-[9px] font-normal text-neutral-400">/ person</span></p>
                        </div>
                      </button>
                    ))}
                  </div>
                  {errors.destination && <p className="mt-1 text-xs text-red-500 font-medium">{errors.destination}</p>}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-accent mb-2 flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-primary" /> Departure Date
                    </label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => {
                        setTravelDate(e.target.value);
                        setErrors({ ...errors, date: '' });
                      }}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.date && <p className="mt-1 text-xs text-red-500 font-medium">{errors.date}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-accent mb-2 flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-primary" /> Number of Travelers
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-300 text-lg font-bold text-accent transition-colors hover:bg-neutral-100"
                      >
                        -
                      </button>
                      <span className="text-base font-bold text-accent w-8 text-center">{guests}</span>
                      <button
                        type="button"
                        onClick={() => setGuests(prev => prev + 1)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-300 text-lg font-bold text-accent transition-colors hover:bg-neutral-100"
                      >
                        +
                      </button>
                      <span className="text-xs text-neutral-500">People</span>
                    </div>
                  </div>
                </div>

                {/* Live pricing breakdown widget */}
                {selectedDestination && (
                  <div className="rounded-2xl bg-neutral-50 p-4 border border-neutral-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-accent">Pricing Summary ({guests} {guests === 1 ? 'person' : 'people'})</p>
                      <p className="text-[11px] text-neutral-500">{selectedDestination.name} • {selectedDestination.duration}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-neutral-500 font-medium">${selectedDestination.price} × {guests}</p>
                      <p className="text-lg font-bold text-primary">${totalCost}</p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-all hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-1.5"
                  >
                    Continue to Passenger Info
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-accent mb-1.5 flex items-center gap-1.5">
                      <User className="h-4 w-4 text-primary" /> Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter traveler name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors({ ...errors, name: '' });
                      }}
                      className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-accent mb-1.5 flex items-center gap-1.5">
                        <Phone className="h-4 w-4 text-primary" /> Phone Number (e.g., +252617059855)
                      </label>
                      <input
                        type="tel"
                        placeholder="+252..."
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors({ ...errors, phone: '' });
                        }}
                        className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 font-mono"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-500 font-medium">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-accent mb-1.5 flex items-center gap-1.5">
                        <Mail className="h-4 w-4 text-primary" /> Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="example@mail.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors({ ...errors, email: '' });
                        }}
                        className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-accent mb-1.5 flex items-center gap-1.5">
                      <Info className="h-4 w-4 text-primary" /> Special Travel Requests (Optional)
                    </label>
                    <textarea
                      placeholder="E.g., airport pickup, dietary needs, specific transit support"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      rows={2}
                      className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                {/* Brief policy reminder */}
                <div className="rounded-xl bg-[#042957]/5 p-3.5 border border-[#042957]/10 text-xs text-accent flex items-start gap-2.5">
                  <span className="mt-0.5 rounded-full bg-[#042957]/10 p-1 text-accent">
                    <Check className="h-3 w-3" />
                  </span>
                  <p>By submitting, you agree to TOL Travel Agency terms. Our certified officer will dial you at <strong>{phone || '+252617059855'}</strong> or email you within 2 hours to process visa credentials and tickets.</p>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="rounded-xl border border-neutral-300 px-5 py-2.5 font-semibold text-accent transition-all hover:bg-neutral-50"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-primary px-8 py-3 font-semibold text-white transition-all hover:bg-primary/90 shadow-lg shadow-primary/20 flex items-center gap-1.5"
                  >
                    Confirm & Book Now
                  </button>
                </div>
              </form>
            )}

            {step === 3 && completedBooking && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-4 space-y-6"
              >
                {/* Visual success check */}
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 animate-bounce">
                  <Sparkles className="h-7 w-7" />
                </div>

                <div>
                  <h4 className="font-display text-2xl font-bold text-accent">Congratulations, {completedBooking.customerName}!</h4>
                  <p className="text-sm text-neutral-500 mt-1">Your reservation proposal is secured successfully.</p>
                </div>

                {/* High Fidelity Boarding Ticket receipt */}
                <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-dashed border-primary/40 bg-gradient-to-br from-[#042957] to-[#0289d7] text-white shadow-xl text-left">
                  {/* Decorative Ticket punch holes */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 h-6 w-6 rounded-full bg-white z-20" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 h-6 w-6 rounded-full bg-white z-20" />

                  <div className="p-5 border-b border-white/10 flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm tracking-widest text-primary">TOL TRAVEL</span>
                    </div>
                    <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-white">CONFIRMED</span>
                  </div>

                  <div className="p-5 space-y-4 text-xs">
                    <div className="flex justify-between">
                      <div>
                        <p className="text-[10px] text-white/60 uppercase">PASSENGER NAME</p>
                        <p className="font-bold text-sm">{completedBooking.customerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-white/60 uppercase">BOOKING REFERENCE</p>
                        <p className="font-mono font-bold text-sm text-yellow-300">{completedBooking.id}</p>
                      </div>
                    </div>

                    <div className="flex justify-between border-t border-white/10 pt-3">
                      <div>
                        <p className="text-[10px] text-white/60 uppercase">DESTINATION</p>
                        <p className="font-bold text-sm flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-primary" /> {completedBooking.destinationName}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-white/60 uppercase">DEPARTURE DATE</p>
                        <p className="font-bold text-sm">{completedBooking.date}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                      <div>
                        <p className="text-[10px] text-white/60 uppercase">PASSENGERS</p>
                        <p className="font-bold text-sm">{completedBooking.travelers} Pax</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-white/60 uppercase">PHONE CONTACT</p>
                        <p className="font-bold text-[11px] font-mono">{completedBooking.phone}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-white/60 uppercase">EST. COST</p>
                        <p className="font-bold text-sm text-yellow-300">${completedBooking.totalCost}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 p-4 text-[10px] text-center text-white/75 border-t border-white/10 font-mono">
                    BARCODE // 0289d7_042957_TOL_TARAVEL_2026
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                    A TOL Travel coordinator will reach you shortly at <strong>{completedBooking.phone}</strong>. For instant confirmation, you can tap to message us directly on WhatsApp with reference ID {completedBooking.id}.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-2 justify-center">
                    <a
                      href={`https://wa.me/252617059855?text=Hi%20TOL%20Travel,%20I%20just%20secured%20my%20booking%20proposal%20${completedBooking.id}%20for%20${completedBooking.destinationName}.%20Please%20guide%20my%20tickets!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-700 flex items-center justify-center gap-1.5"
                    >
                      Instant Chat Confirmation
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="rounded-xl border border-neutral-300 px-6 py-2.5 text-xs font-bold text-accent transition-all hover:bg-neutral-50"
                    >
                      Dismiss Window
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
