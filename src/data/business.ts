export type PageId = 'home' | 'fleet' | 'services' | 'about' | 'contact';

export const BUSINESS = {
  name: 'Shri Shikharji Travels',
  tagline: 'Dependable journeys to the foothills of Sammed Shikharji.',
  address: 'Madhuban Main Rd, Madhuban, Jharkhand 825329, India',
  shortAddress: 'Madhuban Main Rd, Jharkhand 825329',
  phoneDisplay: '+91 91100 93377',
  phoneHref: 'tel:+919110093377',
  whatsappNumber: '919110093377',
  hours: 'Open 24 hours (Monday to Sunday)',
  hoursShort: '24/7 Service',
  rating: '4.6',
  reviewCount: '103+',
  coordinates: {
    lat: 24.0071884,
    lng: 86.1482627,
    display: '24.0071884, 86.1482627',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=24.0071884,86.1482627&t=k&z=17&ie=UTF8&iwloc=&output=embed',
  mapOpenUrl:
    'https://www.google.com/maps/search/?api=1&query=24.0071884,86.1482627',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Namaste Shri Shikharji Travels, I would like to inquire about booking a ride in Madhuban.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export const IMAGES = {
  heroHills: '/src/assets/images/hero_shikharji_hills_1798631096833.jpg',
  sedan: '/src/assets/images/fleet_sedan_1798631098659.jpg',
  innova: '/src/assets/images/fleet_innova_1798631098914.jpg',
  ertiga: '/src/assets/images/fleet_ertiga_1798631098831.jpg',
  tempo: '/src/assets/images/fleet_tempo_1798631098555.jpg',
  templeRoad: '/src/assets/images/service_temple_road_1798631098664.jpg',
};

export type VehicleCategory = 'all' | 'sedan' | 'suv' | 'tempo';

export interface Vehicle {
  id: string;
  name: string;
  category: Exclude<VehicleCategory, 'all'>;
  categoryLabel: string;
  seats: string;
  luggage: string;
  bestFor: string;
  image?: string;
  features: string[];
  rateNote: string;
  featured?: boolean;
}

export const VEHICLES: Vehicle[] = [
  {
    id: 'dzire-sedan',
    name: 'Compact AC Sedan',
    category: 'sedan',
    categoryLabel: 'Sedan',
    seats: '4 Passengers',
    luggage: '2 Large Bags',
    bestFor: 'Solo pilgrims, couples & quick Parasnath Station pickups',
    image: IMAGES.sedan,
    features: ['Dual-zone AC', 'Clean fabric seating', 'Phone charging port', 'Local hill driver'],
    rateNote: 'Ideal for short station transfers & point-to-point rides',
    featured: true,
  },
  {
    id: 'executive-mpv',
    name: 'Family 6-Seater MPV',
    category: 'suv',
    categoryLabel: 'SUV & MPV',
    seats: '6–7 Passengers',
    luggage: '3–4 Bags',
    bestFor: 'Small families visiting Madhuban dharamshalas & nearby temples',
    image: IMAGES.ertiga,
    features: ['Rear roof AC vents', 'Spacious middle row', 'Smooth highway ride', 'Ample legroom'],
    rateNote: 'Balanced comfort for family outstation and airport trips',
    featured: true,
  },
  {
    id: 'innova-suv',
    name: 'Premium 7-Seater SUV',
    category: 'suv',
    categoryLabel: 'SUV & MPV',
    seats: '7 Passengers',
    luggage: '4–5 Large Bags',
    bestFor: 'Senior pilgrims, long-distance airport transfers & multi-day tours',
    image: IMAGES.innova,
    features: ['Captain seat comfort', 'Climate control AC', 'Extra suspension comfort', 'First-aid & water'],
    rateNote: 'Preferred for Ranchi, Gaya, Deoghar & Kolkata highway routes',
    featured: true,
  },
  {
    id: 'tempo-12',
    name: '12–17 Seater Tempo Traveller',
    category: 'tempo',
    categoryLabel: 'Tempo Traveller',
    seats: '12–17 Passengers',
    luggage: '12+ Bags & Roof Carrier',
    bestFor: 'Joint families, Jain sanghs & organized pilgrimage groups',
    image: IMAGES.tempo,
    features: ['Push-back reclining seats', 'High-output AC', 'Wide panoramic windows', 'Generous aisle space'],
    rateNote: 'Group charter available for single-day & multi-day circuits',
    featured: true,
  },
  {
    id: 'executive-sedan',
    name: 'Executive Sedan (City / Ciaz Class)',
    category: 'sedan',
    categoryLabel: 'Sedan',
    seats: '4 Passengers',
    luggage: '3 Large Bags',
    bestFor: 'Business visits & comfortable Ranchi or Dhanbad airport runs',
    features: ['Rear AC vents', 'Spacious boot', 'Quiet cabin', 'Experienced chauffeur'],
    rateNote: 'Available on prior request for corporate & VIP transfers',
  },
  {
    id: 'tempo-26',
    name: '20–26 Seater Group Coach',
    category: 'tempo',
    categoryLabel: 'Tempo Traveller',
    seats: '20–26 Passengers',
    luggage: 'Full Under-Deck Storage',
    bestFor: 'Large religious yatras, community tours & extended Jharkhand circuits',
    features: ['Air-conditioned cabin', 'PA mic system', 'Reclining high-back seats', 'Luggage bay'],
    rateNote: 'Custom multi-day quotes tailored to group itinerary',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Parasnath Railway Station Pickup & Drop-Off',
    summary:
      'Direct, punctual transfers between Parasnath Junction and every dharamshala, hotel, and temple lane along Madhuban Main Road. Drivers track live train arrivals—even for late-night and pre-dawn trains.',
    highlights: [
      '24/7 pickup matching late-night & 3 AM train arrivals',
      'Direct drop at your dharamshala gate without hidden waiting charges',
      'Confirmed driver contact shared prior to station arrival',
    ],
  },
  {
    number: '02',
    title: 'Shri Sammed Shikharji Pilgrimage Transfers',
    summary:
      'Thoughtfully timed local rides built around the sacred climb and darshan schedule. Early-morning foothill drops before sunrise, return pickups after Vandana, and guided visits to nearby temples in Madhuban.',
    highlights: [
      'Pre-dawn drops at the Shikharji trek starting point',
      'Local darshan circuit covering Bhomiyaji Mandir, Jal Mandir & more',
      'Patient, courteous drivers experienced with elderly pilgrims',
    ],
  },
  {
    number: '03',
    title: 'Outstation & Airport Taxi Bookings',
    summary:
      'Reliable one-way and round-trip highway cabs connecting Madhuban to major Jharkhand, Bihar, and West Bengal transit hubs with clean AC vehicles and transparent fare confirmations.',
    highlights: [
      'Birsa Munda Airport (Ranchi) & Gaya International Airport transfers',
      'Multi-day pilgrimage circuits: Pawapuri, Rajgir, Bodh Gaya, Deoghar',
      'Well-maintained highway vehicles with upfront km & toll clarity',
    ],
  },
  {
    number: '04',
    title: 'Group Charters & Sangh Convoys',
    summary:
      'Coordinated fleet planning for large families, Jain sanghs, and community groups arriving across multiple trains or flights, ensuring everyone travels together safely and on schedule.',
    highlights: [
      'AC Tempo Travellers & coordinated multi-SUV convoys',
      'Luggage-friendly vehicles with dedicated roof carriers',
      'Single point of coordination on call and WhatsApp',
    ],
  },
];

export interface RouteItem {
  destination: string;
  distance: string;
  duration: string;
  recommended: string;
  tripType: string;
}

export const POPULAR_ROUTES: RouteItem[] = [
  {
    destination: 'Parasnath Railway Station (PNME)',
    distance: '18 km',
    duration: '30–35 min',
    recommended: 'Sedan / SUV',
    tripType: '24/7 One-way & Round-trip',
  },
  {
    destination: 'Dhanbad Junction / City',
    distance: '65 km',
    duration: '1 hr 45 min',
    recommended: 'Sedan / MPV',
    tripType: 'Station & Intercity',
  },
  {
    destination: 'Giridih Town / Station',
    distance: '38 km',
    duration: '1 hr 10 min',
    recommended: 'Sedan / MPV',
    tripType: 'Local & Outstation',
  },
  {
    destination: 'Deoghar (Baidyanath Dham)',
    distance: '125 km',
    duration: '3 hr 15 min',
    recommended: 'Innova SUV / Tempo',
    tripType: 'Pilgrimage Tour',
  },
  {
    destination: 'Ranchi City & Birsa Munda Airport',
    distance: '165 km',
    duration: '4 hr',
    recommended: 'Sedan / Innova SUV',
    tripType: 'Airport Transfer',
  },
  {
    destination: 'Bodh Gaya / Gaya Airport',
    distance: '175 km',
    duration: '4 hr 15 min',
    recommended: 'Innova SUV / Tempo',
    tripType: 'Airport & Circuit',
  },
  {
    destination: 'Rajgir & Pawapuri Jal Mandir',
    distance: '185 km',
    duration: '4 hr 30 min',
    recommended: 'Innova SUV / Tempo',
    tripType: 'Jain Pilgrimage Circuit',
  },
  {
    destination: 'Kolkata (Howrah / Airport)',
    distance: '340 km',
    duration: '6 hr 30 min',
    recommended: 'Innova SUV / Tempo',
    tripType: 'Long-Distance Outstation',
  },
];

export interface ReviewItem {
  name: string;
  city: string;
  route: string;
  rating: number;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    name: 'Rajesh Jain',
    city: 'Ahmedabad, Gujarat',
    route: 'Parasnath Station → Madhuban Dharamshala',
    rating: 5,
    quote:
      'Our train reached Parasnath at 2:40 AM and the driver was already waiting outside the exit gate with a spotless car. Reached our dharamshala calmly in 30 minutes with fair pricing.',
  },
  {
    name: 'Meera & Sunil Agarwal',
    city: 'Jaipur, Rajasthan',
    route: 'Madhuban → Pawapuri & Rajgir Circuit',
    rating: 5,
    quote:
      'Booked a 7-seater SUV for my elderly parents. The driver was respectful, never rushed us during darshan, and knew every smooth stop along the highway back to Gaya Airport.',
  },
  {
    name: 'Prashant Kothari',
    city: 'Mumbai, Maharashtra',
    route: '14-Member Sangh · Tempo Traveller',
    rating: 5,
    quote:
      'Coordinating 14 family members across two trains seemed stressful until we called Shri Shikharji Travels. Both pickups were on time, AC worked great, and billing matched the quote.',
  },
  {
    name: 'Ankita Sharma',
    city: 'Kolkata, West Bengal',
    route: 'Ranchi Airport → Madhuban Main Rd',
    rating: 4,
    quote:
      'Quick WhatsApp confirmation and polite communication throughout. The sedan was neat, clean, and comfortable for the four-hour drive straight to Madhuban.',
  },
];

export const ABOUT_STANDARDS = [
  {
    number: '01',
    title: 'Punctual 24/7 Dispatch',
    description:
      'Trains to Parasnath arrive at all hours. Our local team stays reachable Monday through Sunday, day and night, so no traveler waits stranded outside the station.',
  },
  {
    number: '02',
    title: 'Local Madhuban Mastery',
    description:
      'Every driver knows the exact dharamshala lanes, early-morning foothill gates, and best highway routes toward Ranchi, Deoghar, Gaya, and Pawapuri.',
  },
  {
    number: '03',
    title: 'Clean, Well-Maintained AC Fleet',
    description:
      'From 4-seater sedans to 26-seater coaches, vehicles undergo regular checks and cabin cleaning before every pickup—ideal for families and senior citizens.',
  },
  {
    number: '04',
    title: 'Transparent, Fair Pricing',
    description:
      'Fares, tolls, and waiting terms are clarified upfront over phone or WhatsApp before your ride begins, backed by the trust of 103+ Google reviews.',
  },
];
