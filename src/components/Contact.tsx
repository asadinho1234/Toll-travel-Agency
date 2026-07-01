import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, Sparkles, PhoneCall, Check } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+252');
  const [subject, setSubject] = useState('Flight Booking');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please provide your full name';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Valid email is required';
    if (!phone.trim() || phone === '+252') errs.phone = 'Valid phone is required';
    if (!message.trim()) errs.message = 'Please input your inquiry message';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTicketId(`TOL-INQ-${Math.floor(1000 + Math.random() * 9000)}`);
      
      // Reset fields
      setName('');
      setEmail('');
      setPhone('+252');
      setMessage('');
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">CONTACT US</span>
          <h3 className="font-display text-3xl sm:text-4xl font-black text-accent mt-3 tracking-tight">
            We Are Always Here to Guide Your Voyage
          </h3>
          <p className="text-sm text-neutral-500 mt-3 font-medium">
            Have questions about visas, schedules, flight tickets, or pricing? Drop us a line below or reach us instantly via Phone or WhatsApp for rapid expert travel support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Info panels (Col 5) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {/* Rapid Direct call panel */}
            <div className="rounded-3xl bg-gradient-to-br from-[#042957] to-[#0289d7] text-white p-6 shadow-lg relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-4">
                <PhoneCall className="h-40 w-40" />
              </div>
              <div className="space-y-4 relative z-10">
                <span className="rounded bg-white/25 px-2.5 py-0.5 text-[9px] tracking-wider uppercase font-bold">24/7 TRAVEL HOTLINE</span>
                <h4 className="font-display text-2xl font-bold">Direct Phone Consultation</h4>
                <p className="text-xs text-neutral-200">Tap below to call our travel advisor instantly. We speak English, Somali, and Arabic.</p>
                
                <div className="pt-2">
                  <a
                    href="tel:+252617059855"
                    className="inline-flex items-center gap-3 bg-white text-accent hover:bg-neutral-100 rounded-2xl px-6 py-3.5 text-sm font-extrabold font-mono shadow-md tracking-wider transition-colors"
                  >
                    <Phone className="h-4.5 w-4.5 text-primary" /> +252 617 059 855
                  </a>
                </div>
                <p className="text-[10px] text-neutral-300">*No charge for WhatsApp phone consultation.</p>
              </div>
            </div>

            {/* General contacts column */}
            <div className="space-y-4">
              
              {/* Email Card */}
              <div className="flex gap-4 p-4 rounded-2xl border border-neutral-100 bg-neutral-50/50">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0289d7]/10 text-primary flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-accent uppercase tracking-wider">Email Inquiry Desk</h5>
                  <p className="text-sm font-semibold text-accent mt-0.5">support@toltravel.com</p>
                  <p className="text-[10px] text-neutral-400">Written quotes within 4 hours</p>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex gap-4 p-4 rounded-2xl border border-neutral-100 bg-neutral-50/50">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0289d7]/10 text-primary flex-shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-accent uppercase tracking-wider">Physical Headquarters</h5>
                  <p className="text-sm font-semibold text-accent mt-0.5">Liido Coast Boulevard, Block 4B</p>
                  <p className="text-[10px] text-neutral-400">Mogadishu, Somalia (opposite Liido Beach)</p>
                </div>
              </div>

              {/* Operating hours Card */}
              <div className="flex gap-4 p-4 rounded-2xl border border-neutral-100 bg-neutral-50/50">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0289d7]/10 text-primary flex-shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-accent uppercase tracking-wider">Office Hours</h5>
                  <p className="text-sm font-semibold text-accent mt-0.5">Saturday - Thursday: 8:00 AM - 6:00 PM</p>
                  <p className="text-[10px] text-neutral-400">Online support: 24h / 7 Days</p>
                </div>
              </div>

            </div>

          </div>

          {/* Right: Contact Form (Col 7) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-neutral-100 bg-white p-6 md:p-8 shadow-md">
              <h4 className="font-display text-xl font-bold text-accent mb-1.5 text-left">Send Online Travel Inquiry</h4>
              <p className="text-xs text-neutral-500 mb-6 text-left">Specify your passport/visa needs or target destination below for customized feedback.</p>

              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="text-left">
                        <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-1.5">Full Name</label>
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setErrors({ ...errors, name: '' });
                          }}
                          className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-xs text-accent focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                        {errors.name && <p className="mt-1 text-[10px] text-red-500 font-medium">{errors.name}</p>}
                      </div>

                      <div className="text-left">
                        <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-1.5">Email Address</label>
                        <input
                          type="email"
                          placeholder="name@email.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors({ ...errors, email: '' });
                          }}
                          className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-xs text-accent focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                        {errors.email && <p className="mt-1 text-[10px] text-red-500 font-medium">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="text-left">
                        <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-1.5">Phone (WhatsApp)</label>
                        <input
                          type="tel"
                          placeholder="+252..."
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setErrors({ ...errors, phone: '' });
                          }}
                          className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-xs text-accent focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 font-mono"
                        />
                        {errors.phone && <p className="mt-1 text-[10px] text-red-500 font-medium">{errors.phone}</p>}
                      </div>

                      <div className="text-left">
                        <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-1.5">Inquiry Subject</label>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-xs text-accent bg-neutral-50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        >
                          <option>Flight Booking</option>
                          <option>Visa Assistance</option>
                          <option>Custom Tour Package</option>
                          <option>Hotel Reservation</option>
                          <option>Other / General</option>
                        </select>
                      </div>
                    </div>

                    <div className="text-left">
                      <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-1.5">Detailed Message</label>
                      <textarea
                        placeholder="Please write down details e.g., traveler count, preferred destination, departure date ranges..."
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setErrors({ ...errors, message: '' });
                        }}
                        rows={4}
                        className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-xs text-accent focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                      />
                      {errors.message && <p className="mt-1 text-[10px] text-red-500 font-medium">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-[#042957] hover:bg-primary py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-all shadow-md shadow-[#042957]/15 flex items-center justify-center gap-2 disabled:bg-neutral-300 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Broadcasting Inquiry Proposal...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" /> Dispatch My Travel Inquiry
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12 space-y-5"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check className="h-7 w-7" />
                    </div>

                    <div className="space-y-1">
                      <h5 className="font-display text-xl font-bold text-accent">Inquiry Secured Successfully!</h5>
                      <p className="text-xs text-neutral-500">Your custom reference is <span className="font-mono font-bold text-primary">{ticketId}</span></p>
                    </div>

                    <p className="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
                      Thank you for trusting TOL Travel Agency. A verified travel advisor has been assigned to your query and will contact you via phone or email within <strong>2 hours</strong> to process pricing.
                    </p>

                    <div className="flex justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setSubmitSuccess(false)}
                        className="rounded-xl border border-neutral-300 px-5 py-2.5 text-xs font-bold text-accent hover:bg-neutral-50 transition-colors"
                      >
                        Send Another Query
                      </button>
                      <a
                        href={`https://wa.me/252617059855?text=Hi%20TOL%20Travel,%20I%20just%20submitted%20my%20inquiry%20reference%20${ticketId}.%20Please%20assign%20me%20a%20ticket%20consultant.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white transition-colors"
                      >
                        WhatsApp Chat Confirm
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
