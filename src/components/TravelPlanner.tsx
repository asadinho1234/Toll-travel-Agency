import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, Check, ChevronRight, HelpCircle, DollarSign, Calendar, MapPin, Tag, ListFilter } from 'lucide-react';
import { CustomPlanInput, CustomItineraryPlan, CustomItineraryDay } from '../types';

interface TravelPlannerProps {
  onTriggerBooking: (customName: string) => void;
}

export default function TravelPlanner({ onTriggerBooking }: TravelPlannerProps) {
  const [inputs, setInputs] = useState<CustomPlanInput>({
    destinationType: 'Beach',
    durationDays: 5,
    budgetTier: 'medium',
    interests: ['Culture', 'Photography'],
    travelersCount: 2
  });

  const [generatedPlan, setGeneratedPlan] = useState<CustomItineraryPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const destinationOptions = [
    { value: 'Beach', label: '🏖️ Tropical Beach & Snorkeling' },
    { value: 'Historical', label: '🏛️ Ancient Ruins & Culture' },
    { value: 'Adventure', label: '🌋 Active Volcanoes & Safaris' },
    { value: 'Nature', label: '🏔️ Swiss Alpine Peaks & Hiking' },
    { value: 'City', label: '🏙️ Futuristic Skyscapes & Shopping' }
  ];

  const interestOptions = [
    'Culture', 'Photography', 'Food Tour', 'Extreme Sports', 'Snorkeling', 'Shopping', 'Wild Safaris', 'Museums'
  ];

  const handleInterestToggle = (interest: string) => {
    setInputs(prev => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      } else {
        return { ...prev, interests: [...prev.interests, interest] };
      }
    });
  };

  const handleGenerate = () => {
    setIsGenerating(true);

    // Simulate short network delay for smooth UX
    setTimeout(() => {
      // Calculate dynamic prices
      let basePricePerDay = 100;
      if (inputs.destinationType === 'Beach') basePricePerDay = 130;
      if (inputs.destinationType === 'Nature') basePricePerDay = 160;
      if (inputs.destinationType === 'City') basePricePerDay = 120;
      if (inputs.destinationType === 'Historical') basePricePerDay = 90;

      let multiplier = 1;
      if (inputs.budgetTier === 'budget') multiplier = 0.75;
      if (inputs.budgetTier === 'premium') multiplier = 1.8;

      const costPerPerson = Math.round((basePricePerDay * inputs.durationDays * multiplier) + (inputs.interests.length * 25));

      // Build personalized activities based on selections
      const days: CustomItineraryDay[] = [];
      const activitiesByStyle: Record<string, string[]> = {
        'Beach': [
          'Sunrise paddleboarding & beachside coconut water',
          'Snorkeling at the vibrant coral house reefs with marine guides',
          'Private sunset sailboat cruise around surrounding sandbanks',
          'Seafood beach barbecue party with local live music',
          'Relaxing herbal massage at the oceanfront spa deck'
        ],
        'Historical': [
          'Guided historical walking tour through century-old cathedral ruins',
          'Museum skip-the-line guided entrance & archaeological briefing',
          'Local authentic culinary cooking masterclass with master chef',
          'Sunset photography stroll along traditional stone streets',
          'Local handcraft market excursion with custom souvenir crafting'
        ],
        'Adventure': [
          'Sunrise deep-jungle trek & wild orchid scouting',
          'High-octane ATV quad biking safari across desert dunes',
          'Ziplining across misty river canyons with safety crew',
          'Campfire dinner under the stars with stargazing specialists',
          'Early-morning wildlife tracking game drive in rugged savannah'
        ],
        'Nature': [
          'Wildflower meadow hiking trail to peak scenic lookouts',
          'High-altitude cable car transit with dramatic panoramic photos',
          'Emerald glacier lake cruise and picnic on the shore',
          'Thermal natural hot-spring spa soak under pine forest canopy',
          'Local farm cheese and chocolate pairing seminar'
        ],
        'City': [
          'Futuristic observation deck visit on 100th floor',
          'Guided high-street fashion tour and personal styling advice',
          'Luxury yacht harbor dinner cruise among neon skyscrapers',
          'VR immersive museum entry & interactive robotic art exhibition',
          'Elite rooftop restaurant tasting menu overlooking city skyline'
        ]
      };

      const selectedActs = activitiesByStyle[inputs.destinationType] || activitiesByStyle['Beach'];

      for (let d = 1; d <= inputs.durationDays; d++) {
        const actIndex = (d - 1) % selectedActs.length;
        days.push({
          day: d,
          title: `Day ${d}: ${d === 1 ? 'Arrival & Unwinding' : d === inputs.durationDays ? 'Farewell & Departure' : 'Uncharted Discovery'}`,
          description: `Embark on highly customized activities aligned to your selected travel pace and curated preferences.`,
          activity: selectedActs[actIndex],
          mealsIncluded: d === 1 ? ['Dinner'] : d === inputs.durationDays ? ['Breakfast'] : ['Breakfast', 'Lunch']
        });
      }

      // Generate customized tips
      const tipsByBudget = {
        'budget': [
          'Use local currency rather than big hotel exchange counters for small purchases.',
          'Consider our pre-arranged shared transit transfers to cut down private taxi costs.',
          'Dine at family-owned local bistros we listed in your guide to taste authentic dishes at 50% less cost.'
        ],
        'medium': [
          'We recommend booking dining spots 48h in advance; your TOL host can handle this for you.',
          'Pack versatile smart-casual clothing suited for both walking and upscale dining.',
          'Bring a compact powerbank to ensure your smartphone stays powered during long game drives.'
        ],
        'premium': [
          'All private yacht excursions have customized menus; communicate your dietary needs to us.',
          'Fast-track airport clearance and private luxury sedan transfers are pre-booked.',
          'Your dedicated 24/7 travel butler will contact you on WhatsApp 24h before takeoff.'
        ]
      };

      const essentialTips = tipsByBudget[inputs.budgetTier];

      setGeneratedPlan({
        id: `TOL-PLAN-${Math.floor(1000 + Math.random() * 9000)}`,
        destination: `${inputs.destinationType} Custom Voyage`,
        durationDays: inputs.durationDays,
        budgetLevel: inputs.budgetTier.toUpperCase(),
        estimatedCostPerPerson: costPerPerson,
        days,
        essentialTips
      });
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <div className="rounded-3xl border border-neutral-100 bg-white p-6 md:p-8 shadow-xl" id="custom-travel-planner">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary">
            <Compass className="h-6 w-6 animate-spin-slow" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-accent">Smart Travel Cost Estimator</h3>
            <p className="text-xs text-neutral-500">Plan customized tours instantly • Get detailed daily activities</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 self-start md:self-auto rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          <Sparkles className="h-3.5 w-3.5" /> AI Engine Assisted
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input panel (Col 5) */}
        <div className="lg:col-span-5 space-y-5 border-b lg:border-b-0 lg:border-r border-neutral-100 pb-6 lg:pb-0 lg:pr-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-2">Destination Environment</label>
            <div className="space-y-1.5">
              {destinationOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setInputs({ ...inputs, destinationType: opt.value })}
                  className={`w-full text-left rounded-xl border p-2.5 text-xs font-medium transition-all flex items-center justify-between ${
                    inputs.destinationType === opt.value
                      ? 'border-primary bg-primary/5 text-primary font-semibold'
                      : 'border-neutral-200 hover:bg-neutral-50 text-neutral-700'
                  }`}
                >
                  <span>{opt.label}</span>
                  {inputs.destinationType === opt.value && <Check className="h-3.5 w-3.5 text-primary" />}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-2 flex items-center gap-1">
                <Calendar className="h-3 w-3 text-primary" /> Duration (Days)
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInputs(prev => ({ ...prev, durationDays: Math.max(3, prev.durationDays - 1) }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-sm font-bold text-accent hover:bg-neutral-100"
                >
                  -
                </button>
                <span className="text-sm font-bold text-accent w-6 text-center">{inputs.durationDays}</span>
                <button
                  type="button"
                  onClick={() => setInputs(prev => ({ ...prev, durationDays: Math.min(10, prev.durationDays + 1) }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-sm font-bold text-accent hover:bg-neutral-100"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-2">Travelers</label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInputs(prev => ({ ...prev, travelersCount: Math.max(1, prev.travelersCount - 1) }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-sm font-bold text-accent hover:bg-neutral-100"
                >
                  -
                </button>
                <span className="text-sm font-bold text-accent w-6 text-center">{inputs.travelersCount}</span>
                <button
                  type="button"
                  onClick={() => setInputs(prev => ({ ...prev, travelersCount: prev.travelersCount + 1 }))}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-sm font-bold text-accent hover:bg-neutral-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-2 flex items-center gap-1">
              <DollarSign className="h-3 w-3 text-primary" /> Comfort & Budget Level
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-neutral-100 p-1 rounded-xl">
              {(['budget', 'medium', 'premium'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setInputs({ ...inputs, budgetTier: tier })}
                  className={`py-1.5 text-[10px] font-bold rounded-lg uppercase tracking-wider transition-all ${
                    inputs.budgetTier === tier
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-neutral-500 hover:text-accent'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-accent mb-1.5">Recreational Interests</label>
            <div className="flex flex-wrap gap-1.5">
              {interestOptions.map((interest) => {
                const active = inputs.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestToggle(interest)}
                    className={`px-2.5 py-1 text-[10px] font-semibold rounded-full border transition-all ${
                      active
                        ? 'bg-accent border-accent text-white'
                        : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300'
                    }`}
                  >
                    {active ? '✓ ' : ''}{interest}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full rounded-xl bg-[#042957] hover:bg-[#0289d7] py-3 text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 shadow-md flex items-center justify-center gap-2 disabled:bg-neutral-400 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Calculating Excursion Schedules...
              </>
            ) : (
              <>
                <Compass className="h-4 w-4" /> Calculate Estimates & Build Itinerary
              </>
            )}
          </button>
        </div>

        {/* Right Output panel (Col 7) */}
        <div className="lg:col-span-7 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {!generatedPlan && !isGenerating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 px-4 space-y-3"
              >
                <div className="mx-auto h-16 w-16 bg-neutral-50 rounded-2xl flex items-center justify-center border border-neutral-100 text-neutral-400">
                  <ListFilter className="h-8 w-8" />
                </div>
                <h4 className="font-display font-bold text-base text-accent">Curate Your Custom Excursion</h4>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  Adjust duration sliders, pick your favorite activities, and select budget preferences on the left to see instant customized travel schedules and realistic cost breakdowns.
                </p>
              </motion.div>
            )}

            {isGenerating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 space-y-4"
              >
                <div className="relative mx-auto h-14 w-14">
                  <div className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                  <Compass className="absolute inset-2.5 h-8 w-8 text-primary animate-pulse" />
                </div>
                <div>
                  <h5 className="font-display font-semibold text-accent text-sm">Structuring Customized Schedule</h5>
                  <p className="text-[11px] text-neutral-400">Cross-referencing destination seasons, hotels, and tourist guides...</p>
                </div>
              </motion.div>
            )}

            {generatedPlan && !isGenerating && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-5"
                id="generated-plan-results"
              >
                {/* Cost Header card */}
                <div className="bg-gradient-to-r from-[#042957] to-[#0289d7] text-white p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-md">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider font-bold bg-white/20 px-2 py-0.5 rounded text-white">{generatedPlan.budgetLevel} Comfort</span>
                    <h4 className="font-display text-lg font-bold mt-1 flex items-center gap-1.5">
                      <MapPin className="h-4.5 w-4.5 text-primary" /> {generatedPlan.destination}
                    </h4>
                    <p className="text-xs text-neutral-300">Customized Plan • {generatedPlan.durationDays} Days for {inputs.travelersCount} Travelers</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-right w-full sm:w-auto">
                    <p className="text-[10px] text-neutral-200">ESTIMATED PER PERSON</p>
                    <p className="text-2xl font-bold font-display text-yellow-300">${generatedPlan.estimatedCostPerPerson}</p>
                    <p className="text-[9px] text-neutral-300">Total: ${generatedPlan.estimatedCostPerPerson * inputs.travelersCount}</p>
                  </div>
                </div>

                {/* Day-by-day mini accordion list */}
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2">
                  {generatedPlan.days.map((day) => (
                    <div key={day.day} className="border border-neutral-100 rounded-xl p-3 bg-neutral-50/50 hover:bg-neutral-50 transition-all">
                      <div className="flex justify-between items-center text-[10px] font-bold text-primary mb-1">
                        <span>DAY {day.day} • {day.title}</span>
                        <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded">Meals: {day.mealsIncluded.join(', ')}</span>
                      </div>
                      <p className="text-xs font-semibold text-accent leading-tight mb-1">{day.activity}</p>
                      <p className="text-[10px] text-neutral-500 leading-relaxed">{day.description}</p>
                    </div>
                  ))}
                </div>

                {/* Essential Tips */}
                <div className="rounded-xl border border-yellow-200 bg-yellow-50/50 p-3.5 text-xs text-amber-900">
                  <p className="font-bold flex items-center gap-1.5 text-amber-950 mb-1.5">
                    <Tag className="h-3.5 w-3.5 text-amber-700" /> Essential Excursion Tips
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-[11px] text-amber-800">
                    {generatedPlan.essentialTips.map((tip, idx) => (
                      <li key={idx} className="leading-relaxed">{tip}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-[10px] text-neutral-400 max-w-xs">
                    *TOL estimates are close proxies based on seasonal industry rates. Final prices may adjust during live reservation steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => onTriggerBooking(`${inputs.destinationType} Custom ${generatedPlan.durationDays}D Plan`)}
                    className="rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-primary/90 flex items-center gap-1"
                  >
                    Secure This Custom Plan <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
