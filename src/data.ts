import { Destination, ServiceItem, Review, CustomItineraryPlan } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'dest-1',
    name: 'Maldives Paradise Escape',
    location: 'Maldives, Indian Ocean',
    rating: 4.9,
    reviewsCount: 142,
    price: 1250,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800',
    description: 'Immerse yourself in overwater bungalows, crystal-clear turquoise lagoons, and private white sand beaches. The ultimate tropical sanctuary for relaxation and snorkeling.',
    category: 'Beach',
    duration: '5 Days, 4 Nights',
    tags: ['Luxury', 'Romantic', 'Honeymoon'],
    highlights: ['Stay in Luxury Overwater Villa', 'Private Reef Snorkeling Excursion', 'Candlelit Sunset Dinner on Beach', 'Full-body Balinese Spa Treatment']
  },
  {
    id: 'dest-2',
    name: 'Cappadocia Fairy Chimneys',
    location: 'Cappadocia, Turkey',
    rating: 4.8,
    reviewsCount: 98,
    price: 890,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    description: 'Drift high above the spectacular volcanic landscape in a sunrise hot air balloon flight, explore deep underground cities, and reside in authentic carved cave suites.',
    category: 'Adventure',
    duration: '4 Days, 3 Nights',
    tags: ['Culture', 'Adventure', 'Hot Air Balloon'],
    highlights: ['Sunrise Hot Air Balloon Flight', 'Derinkuyu Underground City Tour', 'Stay in a Traditional Cave Hotel', 'Goreme Open Air Museum Ticket']
  },
  {
    id: 'dest-3',
    name: 'Zanzibar Spice Island Tour',
    location: 'Zanzibar, Tanzania',
    rating: 4.7,
    reviewsCount: 84,
    price: 650,
    image: 'https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&q=80&w=800',
    description: 'Explore the narrow, historical stone-paved corridors of Stone Town, bask under the palm-fringed coastlines of Nungwi Beach, and learn the secrets of aromatic spices.',
    category: 'Historical',
    duration: '6 Days, 5 Nights',
    tags: ['Culture', 'Beaches', 'History'],
    highlights: ['Historic Stone Town Guided Walk', 'Spices & Herbal Plantations Tour', 'Snorkeling in Mnemba Atoll Reef', 'Traditional Dhow Boat Sunset Cruise']
  },
  {
    id: 'dest-4',
    name: 'Dubai Luxury & Desert Safari',
    location: 'Dubai, United Arab Emirates',
    rating: 4.9,
    reviewsCount: 215,
    price: 950,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800',
    description: 'Experience futuristic engineering feats, world-class luxury shopping malls, and adrenaline-pumping premium desert safaris featuring dune bashing and gourmet camps.',
    category: 'City',
    duration: '5 Days, 4 Nights',
    tags: ['Luxury', 'Shopping', 'Adventure'],
    highlights: ['Burj Khalifa Observation Deck 124th Floor', 'Dune Bashing & VIP Desert Camp Dinner', 'Dubai Miracle Garden Admission', 'Yacht Marina Sightseeing Cruise']
  },
  {
    id: 'dest-5',
    name: 'Mogadishu Coastal Heritage',
    location: 'Mogadishu, Somalia',
    rating: 4.6,
    reviewsCount: 37,
    price: 780,
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=800',
    description: 'Discover the iconic blue horizons of Liido Beach, the unique historic archways of the old Italian cathedral, and enjoy Somalian coastal hospitality with fresh seafood.',
    category: 'Historical',
    duration: '4 Days, 3 Nights',
    tags: ['Coast', 'Heritage', 'Local Experience'],
    highlights: ['Liido Beach Sunset Walk & Fresh Sea Dinner', 'Historic Gezira Beach Boat Ride', 'Mogadishu Old Town Architectural Walk', 'Local Somalian Cuisine & Cultural Briefing']
  },
  {
    id: 'dest-6',
    name: 'Ancient Rome Exploration',
    location: 'Rome, Italy',
    rating: 4.8,
    reviewsCount: 167,
    price: 1100,
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=800',
    description: 'Step into the theater of history at the mighty Colosseum, marvel at the Vatican Museums, and wander through historic piazzas while enjoying elite gelato.',
    category: 'Historical',
    duration: '5 Days, 4 Nights',
    tags: ['History', 'Food', 'Museums'],
    highlights: ['Skip-the-Line Colosseum & Forum Ticket', 'Vatican Museums & Sistine Chapel Tour', 'Hands-on Pizza & Pasta Making Class', 'Trevi Fountain & Spanish Steps Walk']
  },
  {
    id: 'dest-7',
    name: 'Maasai Mara Wildlife Safari',
    location: 'Maasai Mara, Kenya',
    rating: 4.9,
    reviewsCount: 120,
    price: 1350,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800',
    description: 'Witness the epic circle of life with game drives in search of the Big Five, enjoy breathtaking savannah views, and interact with welcoming local Maasai tribal cultures.',
    category: 'Nature',
    duration: '4 Days, 3 Nights',
    tags: ['Wildlife', 'Nature', 'Safari'],
    highlights: ['3 Daily Big Five Guided Game Drives', 'Maasai Cultural Village Visit', 'Luxury Eco-Camp Accommodation', 'Bush Breakfast at Sunrise']
  },
  {
    id: 'dest-8',
    name: 'Swiss Alps Hiking Expedition',
    location: 'Interlaken, Switzerland',
    rating: 4.9,
    reviewsCount: 74,
    price: 1450,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800',
    description: 'Breathe pure mountain air amidst snow-topped peaks. Hike along wildflower valleys, ride high-altitude cable cars, and cruise crystal blue lakes.',
    category: 'Nature',
    duration: '6 Days, 5 Nights',
    tags: ['Nature', 'Hiking', 'Scenic'],
    highlights: ['Jungfraujoch Top of Europe Train Ticket', 'Guided Panoramic Hike at Grindelwald First', 'Lake Thun Steamboat Cruise', 'Swiss Cheese Fondue Experience']
  }
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Flight Bookings',
    description: 'Direct flight bookings to global destinations with leading airlines. We secure exclusive fares and ideal transit schedules.',
    iconName: 'PlaneTakeoff'
  },
  {
    title: 'Tour Packages',
    description: 'Fully guided historical, beach, and adventure group and private packages designed with elite itineraries and premium hotels.',
    iconName: 'Compass'
  },
  {
    title: 'Hotel Reservations',
    description: 'Access to luxury overwater villas, traditional cave resorts, safari camps, and premium city hotels at unbeatable rates.',
    iconName: 'Hotel'
  },
  {
    title: 'Visa Assistance',
    description: 'End-to-end documentation auditing and application guidance for tourist visas to ensure rapid, stress-free approvals.',
    iconName: 'FileCheck'
  },
  {
    title: 'Customized Itineraries',
    description: 'Tailor-made schedules designed around your budget, pace, and travel tastes. Perfect for honeymoons or families.',
    iconName: 'MapPin'
  },
  {
    title: '24/7 Travel Support',
    description: 'Dedicated travel consultants available online and via phone to assist with transit changes, emergency rebookings, or queries.',
    iconName: 'PhoneCall'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Ahmed Abdi',
    location: 'Mogadishu, Somalia',
    content: 'TOL Travel Agency turned our honeymoon trip to the Maldives into a magical experience! Everything from the flight ticket to the luxury water villa and airport transfers was flawless. Booking with them was extremely easy, and their customer service is unmatched!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'rev-2',
    author: 'Leyla Hassan',
    location: 'Hargeisa',
    content: 'Our family safari package in Kenya was organized with exceptional detail. The guides were extremely knowledgeable and the luxury camps were breathtaking. I really appreciated their 24/7 help desk while we were on the road.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'rev-3',
    author: 'Mustafa Mohamed',
    location: 'Nairobi, Kenya',
    content: 'I booked a customized business + leisure tour to Dubai and Cappadocia through TOL. Their prices were lower than online platforms, and having someone process my visa applications made the entire journey hassle-free. Five stars!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
  }
];

export const WHY_CHOOSE_US_POINTS = [
  {
    title: 'Best Price Guarantee',
    description: 'We match or beat major online platforms with our direct airline and hotel industry contracts, ensuring you get absolute value.',
    iconName: 'DollarSign'
  },
  {
    title: '100% Secure Bookings',
    description: 'Our agency is licensed and verified, offering secure payment methods, official confirmation receipts, and robust travel insurance.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Expert Destination Guides',
    description: 'Our team comprises travel specialists who have personally scouted hotels and excursions to ensure you get authentic tips.',
    iconName: 'Map'
  },
  {
    title: 'Tailor-Made Flexibilities',
    description: 'Change dates, upgrade rooms, or pivot excursions. We understand travel can be unpredictable and stay flexible to your requests.',
    iconName: 'Sliders'
  }
];

export const SAMPLE_ITINERARIES: Record<string, CustomItineraryPlan> = {
  'beach-budget': {
    id: 'plan-bb',
    destination: 'Zanzibar Shores',
    durationDays: 3,
    budgetLevel: 'Budget Friendly',
    estimatedCostPerPerson: 420,
    days: [
      {
        day: 1,
        title: 'Stone Town Cultural Walk',
        description: 'Arrive at Zanzibar Airport. Check-in to a beautiful historic boutique hotel. Afternoon walk in Stone Town.',
        activity: 'Explore historical sites like the House of Wonders and Old Fort. Enjoy local Somalian/Zanzibari fusion tea.',
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'Spice Tour & Nungwi Sunset',
        description: 'Guided tour of local spice farms. Smell aromatic cloves, cinnamon, and cardamoms. Head to Nungwi Beach.',
        activity: 'Learn plant medicine from experts, taste fresh tropical fruits, and watch sunset on Nungwi Beach.',
        mealsIncluded: ['Breakfast', 'Lunch']
      },
      {
        day: 3,
        title: 'Liido Coast Beachside Relaxation',
        description: 'Morning swim in the Indian Ocean. Souvenir shopping in traditional Stone Town markets before departure.',
        activity: 'Snorkel directly from beach shore, purchase local Kanga fabrics and spices to take home.',
        mealsIncluded: ['Breakfast']
      }
    ],
    essentialTips: [
      'Dress modestly when walking inside historic Stone Town.',
      'Carry local currency (Tanzanian Shilling) for small street shopping and tipping.',
      'Try fresh coconut water from beach vendors for organic hydration!'
    ]
  },
  'beach-premium': {
    id: 'plan-bp',
    destination: 'Maldives Overwater Luxury',
    durationDays: 5,
    budgetLevel: 'Premium Luxury',
    estimatedCostPerPerson: 1850,
    days: [
      {
        day: 1,
        title: 'Seaplane Arrival & Overwater Villa Check-in',
        description: 'Take a scenic VIP seaplane from Male International Airport over the coral atolls to your luxury private resort.',
        activity: 'Check-in to your private pool overwater villa. Unwind with a complimentary bottle of sparkling juice and fresh fruit platter.',
        mealsIncluded: ['Dinner']
      },
      {
        day: 2,
        title: 'House Reef Snorkeling & Sunset Dolphin Cruise',
        description: 'Explore the spectacular house reef directly from your villa stairs. In the evening, board a luxury catamaran.',
        activity: 'Swim alongside turtles and harmless reef sharks. Spot wild spinner dolphins jumping beside the boat at golden hour.',
        mealsIncluded: ['Breakfast', 'Lunch', 'Dinner']
      },
      {
        day: 3,
        title: 'Sandbank Picnic & Couple Spa',
        description: 'Sail to an entirely private, isolated sandbank in the middle of the ocean for a personalized gourmet lunch picnic.',
        activity: 'Relax under an elegant umbrella. Return to the resort for an 80-minute couples hot-stone aromatherapy massage.',
        mealsIncluded: ['Breakfast', 'Lunch', 'Dinner']
      },
      {
        day: 4,
        title: 'Jet Ski Safari & Coral Planting',
        description: 'Adrenaline-pumping guided Jet Ski tour around neighboring deserted islands, followed by marine conservation.',
        activity: 'Ride the blue waves with marine guides. Join the resort marine biologist in tagging and planting a personalized coral frame.',
        mealsIncluded: ['Breakfast', 'Dinner']
      },
      {
        day: 5,
        title: 'Sunrise Yoga & Lagoon Departure',
        description: 'Start your last day with a tranquil guided meditation session on the beach jetty as the sun creeps over the ocean.',
        activity: 'Enjoy a lavish floating breakfast in your private pool before boarding your return seaplane.',
        mealsIncluded: ['Breakfast']
      }
    ],
    essentialTips: [
      'Pre-arrange all seaplane timings through TOL Travel Agency at least 72 hours before departure.',
      'Maldives is a strict sun zone; pack high-quality reef-safe sunscreen to protect marine life.',
      'Bring light, breezy cotton resort-wear.'
    ]
  }
};
