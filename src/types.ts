export interface Destination {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewsCount: number;
  price: number;
  image: string;
  description: string;
  category: 'Beach' | 'Historical' | 'Adventure' | 'Nature' | 'City';
  duration: string;
  tags: string[];
  highlights: string[];
}

export interface Booking {
  id: string;
  destinationId: string;
  destinationName: string;
  customerName: string;
  phone: string;
  email: string;
  date: string;
  travelers: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  totalCost: number;
  specialRequests?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface CustomPlanInput {
  destinationType: string;
  durationDays: number;
  budgetTier: 'budget' | 'medium' | 'premium';
  interests: string[];
  travelersCount: number;
}

export interface CustomItineraryDay {
  day: number;
  title: string;
  description: string;
  activity: string;
  mealsIncluded: string[];
}

export interface CustomItineraryPlan {
  id: string;
  destination: string;
  durationDays: number;
  budgetLevel: string;
  estimatedCostPerPerson: number;
  days: CustomItineraryDay[];
  essentialTips: string[];
}
