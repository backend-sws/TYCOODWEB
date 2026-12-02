import type { FaqItem } from "@/types";

export const HOME_TRUST_HIGHLIGHTS = [
  {
    title: "Verified Partners",
    detail: "KYC-checked drivers, mechanics & parking hosts",
  },
  {
    title: "Patna-First Support",
    detail: "Local team across Boring Road, Bailey Road & Kankarbagh",
  },
  {
    title: "Transparent Fares",
    detail: "Clear estimates before you ride, park, or repair",
  },
  {
    title: "4-in-1 Super App",
    detail: "Cabs, Parking, Logistics & Auto Care in one download",
  },
];

export const HOME_HOW_IT_WORKS = [
  {
    step: "1",
    title: "Choose Your Service",
    description:
      "Pick Cab Booking, Parking, Logistics, or Mechanic help inside the Tycood app — or request a callback right here.",
  },
  {
    step: "2",
    title: "Get Matched in Patna",
    description:
      "View transparent pricing and get matched with verified nearby drivers, parking lots, tempos, or garages.",
  },
  {
    step: "3",
    title: "Track & Complete Smoothly",
    description:
      "Real-time updates, reliable local support, and zero hassle across Patna, Bihar.",
  },
];

// Update these figures with your latest live Patna operational counts anytime
export const PATNA_IMPACT_METRICS = [
  {
    value: "2,400+",
    label: "Patna App Users & Riders",
    detail: "Commuters & vehicle owners across Patna",
  },
  {
    value: "320+",
    label: "Verified Local Partners",
    detail: "Cab drivers, parking hosts, tempos & mechanics",
  },
  {
    value: "18+",
    label: "Patna Zones Active",
    detail: "Boring Rd, Bailey Rd, Kankarbagh, Airport & more",
  },
  {
    value: "4.8/5",
    label: "Early Pilot Rating",
    detail: "Rated for punctual pickups & transparent pricing",
  },
];

export interface PatnaTestimonial {
  id: string;
  name: string;
  role: string;
  locality: string;
  service: string;
  quote: string;
  rating: number;
}

export const PATNA_TESTIMONIALS: PatnaTestimonial[] = [
  {
    id: "review-cab",
    name: "Ankit Verma",
    role: "Daily Commuter",
    locality: "Boring Road, Patna",
    service: "Cab Booking",
    rating: 5,
    quote:
      "My early-morning airport drop from Boring Road used to be stressful with last-minute cancellations. Tycood matched a clean sedan on time with exact upfront fare.",
  },
  {
    id: "review-parking",
    name: "Priya Sinha",
    role: "Car Owner",
    locality: "Maurya Lok, Patna",
    service: "Smart Parking",
    rating: 5,
    quote:
      "Finding safe car parking near Dakbungalow and Maurya Lok used to take 20 minutes. Reserving a verified bay through Tycood saved so much time and worry.",
  },
  {
    id: "review-logistics",
    name: "Manish Traders",
    role: "Wholesale Business",
    locality: "Kankarbagh, Patna",
    service: "Logistics & Tempo",
    rating: 5,
    quote:
      "We move daily stock between Patliputra and Kankarbagh. Having transparent mini-truck rates and live GPS tracking in one app makes dispatching effortless.",
  },
  {
    id: "review-mechanic",
    name: "Rakesh Choudhary",
    role: "SUV Owner",
    locality: "Bailey Road, Patna",
    service: "Mechanic & Wash",
    rating: 5,
    quote:
      "Called Tycood when my car battery died near Saguna More. A verified technician reached quickly for a jumpstart, and we even booked a weekend foam wash.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What services does the Tycood app offer in Patna, Bihar?",
    answer:
      "Tycood brings four essential mobility and vehicle services into one app: Cab Booking (city, airport & outstation), Smart Parking (hourly & monthly spots), Logistics (parcel & mini-truck delivery), and Mechanic Services (roadside help, repair & foam car wash).",
  },
  {
    question: "Do I need to log in on this website to request a service or callback?",
    answer:
      "No login is required on the website. You can submit the quick callback form or tap WhatsApp Callback, or download the Tycood mobile app on Google Play or the App Store.",
  },
  {
    question: "Which localities in Patna are covered?",
    answer:
      "Tycood is launching across key Patna areas including Boring Road, Bailey Road, Kankarbagh, Fraser Road, Dakbungalow, Patliputra, Rajendra Nagar, Danapur, Patna Junction, and Patna Airport.",
  },
  {
    question: "How can cab owners, parking hosts, or mechanics partner with Tycood?",
    answer:
      "Visit our Partner With Tycood page or select Partner / Fleet in the callback form below to share your details with our Patna onboarding team.",
  },
];

export const PARTNER_TRACKS = [
  {
    title: "Cab Drivers & Fleet Owners",
    description:
      "Attach hatchbacks, sedans, or SUVs in Patna for airport, city, and outstation demand with fair payouts.",
  },
  {
    title: "Parking Space & Plot Owners",
    description:
      "Monetize unused commercial basements, open plots, or apartment slots near busy Patna markets.",
  },
  {
    title: "Logistics & Tempo Owners",
    description:
      "Get consistent intra-city B2B and parcel trips for 2-wheelers, 3-wheelers, and Tata Ace / mini-trucks.",
  },
  {
    title: "Certified Mechanics & Wash Centers",
    description:
      "Receive verified roadside assistance, servicing, and foam car wash bookings from Patna vehicle owners.",
  },
];
