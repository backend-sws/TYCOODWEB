import type { FaqItem, ServiceSlug } from "@/types";

export interface ServiceDefinition {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroHeadline: string;
  heroSubheadline: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  patnaAreas: string[];
  painPoints: { problem: string; solution: string }[];
  offerings: { title: string; description: string }[];
  steps: { title: string; description: string }[];
  faqs: FaqItem[];
}

export const TYCOOD_SERVICES: Record<ServiceSlug, ServiceDefinition> = {
  "cab-booking": {
    slug: "cab-booking",
    name: "Cab Booking in Patna",
    shortName: "Cab Booking",
    badge: "Patna City, Airport & Outstation Rides",
    metaTitle: "Cab Booking in Patna, Bihar — Airport, Local & Outstation Taxi | Tycood",
    metaDescription:
      "Book reliable cabs in Patna, Bihar via the Tycood app. Fast pickups across Boring Road, Bailey Road, Kankarbagh, Patna Junction, and Patna Airport with upfront fares.",
    keywords: [
      "cab booking in Patna",
      "Patna airport taxi",
      "Patna cab service",
      "online taxi Patna Bihar",
      "outstation cab from Patna",
    ],
    heroHeadline: "Reliable Cab Booking Across Patna — Zero Last-Minute Hassles",
    heroSubheadline:
      "From daily office commutes on Bailey Road and Boring Road to early-morning Jay Prakash Narayan Airport drops and Bihar outstation trips, Tycood connects you with verified drivers at upfront fares.",
    image: {
      src: "/images/tycood-cab-sedan.png",
      alt: "Clean white sedan ready for cab rides in Patna via Tycood",
      width: 193,
      height: 131,
    },
    patnaAreas: [
      "Boring Road",
      "Bailey Road",
      "Kankarbagh",
      "Patna Junction",
      "Patna Airport (PAT)",
      "Rajendra Nagar",
    ],
    painPoints: [
      {
        problem: "Frequent driver cancellations during peak Patna traffic",
        solution: "Verified local driver partners committed to accepted pickups.",
      },
      {
        problem: "Unclear surge pricing for airport or railway station rides",
        solution: "Transparent upfront fare estimates visible before ride confirmation.",
      },
      {
        problem: "Switching apps for daily commute vs outstation travel",
        solution: "One Tycood app for local city rides, rentals, and intercity trips.",
      },
    ],
    offerings: [
      {
        title: "Daily City Rides",
        description:
          "Quick point-to-point hatchbacks and sedans across Kankarbagh, Fraser Road, Boring Road, and Danapur.",
      },
      {
        title: "Patna Airport & Junction Transfers",
        description:
          "Punctual pickups and drops for Jay Prakash Narayan International Airport and Patna Junction.",
      },
      {
        title: "Hourly City Rentals",
        description:
          "Keep a dedicated cab for multi-stop shopping, meetings, or hospital visits around Patna.",
      },
      {
        title: "Bihar Outstation Cabs",
        description:
          "Comfortable one-way and round trips to Gaya, Muzaffarpur, Rajgir, Darbhanga, and Bhagalpur.",
      },
    ],
    steps: [
      {
        title: "Download Tycood or Request Callback",
        description: "Install the Tycood mobile app or share your pickup details for quick assistance.",
      },
      {
        title: "Enter Pickup & Drop in Patna",
        description: "See clear fare options for Hatchback, Sedan, or SUV before confirming.",
      },
      {
        title: "Track Live & Ride Safely",
        description: "Live GPS route tracking, verified driver ID, and 24/7 support.",
      },
    ],
    faqs: [
      {
        question: "Which areas in Patna does Tycood Cab Booking cover?",
        answer:
          "Tycood cab services are launching across major Patna zones including Boring Road, Bailey Road, Kankarbagh, Fraser Road, Rajendra Nagar, Patliputra, Danapur, Patna Junction, and Patna Airport.",
      },
      {
        question: "Can I request an airport or outstation cab callback without logging in?",
        answer:
          "Yes. Use the callback form on this page or message our WhatsApp support desk and our Patna team will coordinate with you directly.",
      },
      {
        question: "Are Tycood cab drivers verified?",
        answer:
          "Every driver partner undergoes document, license, and vehicle inspection checks before onboarding on Tycood.",
      },
    ],
  },
  parking: {
    slug: "parking",
    name: "Smart Parking Services in Patna",
    shortName: "Parking Services",
    badge: "Verified Hourly & Monthly Parking in Patna",
    metaTitle: "Parking Services in Patna, Bihar — Find & Reserve Safe Spots | Tycood",
    metaDescription:
      "Find verified car and bike parking spots in Patna with Tycood. Reserve hourly or monthly parking near Boring Road, Dakbungalow, Maurya Lok, and Fraser Road.",
    keywords: [
      "parking in Patna",
      "car parking near Boring Road Patna",
      "monthly parking Patna Bihar",
      "smart parking app Patna",
    ],
    heroHeadline: "Find Safe, Verified Parking Spots in Patna Without Circling",
    heroSubheadline:
      "Stop wasting fuel searching busy markets. Tycood helps Patna car and two-wheeler owners discover secure hourly and monthly parking near commercial hubs, offices, and residences.",
    image: {
      src: "/images/tycood-parking-map.png",
      alt: "Teal location pin over a smart parking map in Patna",
      width: 153,
      height: 139,
    },
    patnaAreas: [
      "Dakbungalow Chowk",
      "Maurya Lok",
      "Boring Road",
      "Fraser Road",
      "Gandhi Maidan",
      "Kankarbagh",
    ],
    painPoints: [
      {
        problem: "No space near crowded markets like Boring Road & Fraser Road",
        solution: "Check nearby verified private & commercial parking spots before you leave.",
      },
      {
        problem: "Risk of towing or unsafe street parking",
        solution: "Park inside gated, attended, or CCTV-monitored Tycood partner lots.",
      },
      {
        problem: "Overpriced unorganized monthly parking deals",
        solution: "Clear hourly and monthly pass rates with digital receipts.",
      },
    ],
    offerings: [
      {
        title: "Hourly Market & Office Parking",
        description:
          "Convenient short-stay car and bike spots near shopping complexes, clinics, and coaching hubs.",
      },
      {
        title: "Monthly Resident & Commuter Passes",
        description:
          "Lock in a dedicated covered or gated spot near your apartment or workplace in Patna.",
      },
      {
        title: "Event & Station Parking",
        description:
          "Pre-planned parking access near Gandhi Maidan, Patna Junction, and major wedding venues.",
      },
      {
        title: "Host Your Empty Space",
        description:
          "Own unused commercial or residential parking in Patna? Earn monthly income as a Tycood host.",
      },
    ],
    steps: [
      {
        title: "Search Nearby Patna Spots",
        description: "Pick your destination zone on the Tycood app map to view available capacity.",
      },
      {
        title: "Choose Hourly or Monthly Plan",
        description: "Compare distance, covered/open options, and transparent parking rates.",
      },
      {
        title: "Navigate & Park Stress-Free",
        description: "Follow turn-by-turn directions directly to the verified entry gate.",
      },
    ],
    faqs: [
      {
        question: "Can I book monthly car parking in Patna through Tycood?",
        answer:
          "Yes, Tycood connects car and bike owners with verified monthly parking spaces across residential and commercial neighborhoods in Patna.",
      },
      {
        question: "How can I list my vacant parking space in Patna?",
        answer:
          "Submit your property details via our Partner page or callback form, and our Patna onboarding team will verify and list your spot.",
      },
      {
        question: "Does Tycood support both two-wheeler and four-wheeler parking?",
        answer:
          "Yes, partner lots list specific slot availability for bikes, hatchbacks, sedans, and SUVs.",
      },
    ],
  },
  logistics: {
    slug: "logistics",
    name: "Logistics & Tempo Services in Patna",
    shortName: "Logistics Services",
    badge: "On-Demand Goods & Mini-Truck Delivery",
    metaTitle: "Logistics & Mini-Truck Delivery in Patna, Bihar | Tycood",
    metaDescription:
      "Fast intra-city logistics, mini-truck, tempo, and parcel transport in Patna, Bihar. Ideal for shopkeepers, D2C businesses, and home shifting with Tycood.",
    keywords: [
      "logistics service in Patna",
      "mini truck booking Patna",
      "goods transport Patna Bihar",
      "tempo for shifting in Patna",
    ],
    heroHeadline: "Fast Intra-City Logistics & Mini-Truck Transport in Patna",
    heroSubheadline:
      "Move parcels, shop inventory, wholesale stock, or household goods across Patna and nearby Bihar districts with verified tempo and mini-truck partners.",
    image: {
      src: "/images/tycood-hero-mobility.jpg",
      alt: "Tycood connected city route and vehicle logistics illustration",
      width: 1024,
      height: 1010,
    },
    patnaAreas: [
      "Patliputra Industrial Area",
      "Mithapur",
      "Danapur",
      "Phulwari Sharif",
      "Zero Mile",
      "Kankarbagh",
    ],
    painPoints: [
      {
        problem: "Endless bargaining at local tempo stands",
        solution: "Transparent distance-based pricing before dispatch.",
      },
      {
        problem: "Zero visibility once goods leave your shop or warehouse",
        solution: "Live GPS route tracking from pickup to unloading.",
      },
      {
        problem: "Unreliable last-minute vehicle availability for B2B deliveries",
        solution: "Dedicated fleet support for Patna retailers, wholesalers, and offices.",
      },
    ],
    offerings: [
      {
        title: "Two-Wheeler & Express Parcel",
        description:
          "Same-day document, medicine, and small-box courier across Patna localities.",
      },
      {
        title: "3-Wheeler & Mini-Truck (Tata Ace / Pickup)",
        description:
          "Reliable load carriers for Kirana, hardware, electronics, and e-commerce inventory.",
      },
      {
        title: "Home & Office Shifting",
        description:
          "Point-to-point transport within Danapur, Bailey Road, Kankarbagh, and Patna City.",
      },
      {
        title: "Business Bulk Dispatch",
        description:
          "Priority recurring logistics plans for Patna distributors and SMEs.",
      },
    ],
    steps: [
      {
        title: "Select Vehicle Capacity",
        description: "Pick two-wheeler parcel, 3-wheeler loader, or mini-truck based on load size.",
      },
      {
        title: "Set Pickup & Drop in Patna",
        description: "Add sender/receiver contact details and see estimated delivery fare.",
      },
      {
        title: "Track Delivery Live",
        description: "Monitor the vehicle route until safe handover at destination.",
      },
    ],
    faqs: [
      {
        question: "What goods vehicles can I arrange in Patna with Tycood?",
        answer:
          "Tycood supports two-wheeler express couriers, 3-wheeler cargo loaders, and mini-trucks for intra-city Patna and nearby Bihar routes.",
      },
      {
        question: "Do you offer recurring business logistics in Patna?",
        answer:
          "Yes, shops, pharmacies, and distributors in Patna can request a custom business callback via the form below.",
      },
    ],
  },
  mechanic: {
    slug: "mechanic",
    name: "Mechanic & Car Care Services in Patna",
    shortName: "Mechanic Services",
    badge: "24/7 Roadside Help, Doorstep Repair & Wash",
    metaTitle: "Car & Bike Mechanic Services in Patna, Bihar — Roadside & Doorstep | Tycood",
    metaDescription:
      "Get trusted car mechanic, bike repair, battery jumpstart, puncture help, and foam car wash in Patna, Bihar with Tycood's verified service partners.",
    keywords: [
      "car mechanic in Patna",
      "roadside assistance Patna Bihar",
      "doorstep car service Patna",
      "car wash in Patna",
    ],
    heroHeadline: "Trusted Car & Bike Mechanic Services Across Patna",
    heroSubheadline:
      "Stranded with a flat tyre or dead battery, or need periodic car servicing and foam wash? Tycood connects you with verified mechanics and service bays in Patna.",
    image: {
      src: "/images/tycood-car-wash-mechanic.jpg",
      alt: "Verified Tycood technician servicing and foam-washing a white sedan",
      width: 297,
      height: 305,
    },
    patnaAreas: [
      "Bailey Road",
      "Boring Road",
      "Patliputra Colony",
      "Kankarbagh",
      "Saguna More",
      "Zero Mile",
    ],
    painPoints: [
      {
        problem: "Getting stranded on Patna highways with no trusted mechanic nearby",
        solution: "Fast roadside assistance dispatch for punctures, jumpstarts, and towing.",
      },
      {
        problem: "Overcharging and unverified spare parts at random workshops",
        solution: "Upfront inspection checklists and transparent service estimates.",
      },
      {
        problem: "Spending entire weekends waiting at car wash or service centers",
        solution: "Doorstep checks or scheduled slot car wash & detailing.",
      },
    ],
    offerings: [
      {
        title: "Emergency Roadside Assistance",
        description:
          "Flat tyre repair, battery jumpstart, fuel delivery, and breakdown recovery across Patna.",
      },
      {
        title: "Periodic Car & Bike Servicing",
        description:
          "Engine oil change, brake inspection, filter replacement, and AC checkups.",
      },
      {
        title: "Foam Car Wash & Interior Detailing",
        description:
          "High-pressure exterior foam wash, vacuuming, and cabin sanitization.",
      },
      {
        title: "Pre-Trip Vehicle Inspection",
        description:
          "Complete safety check before highway drives out of Patna.",
      },
    ],
    steps: [
      {
        title: "Pick Repair or Car Care Service",
        description: "Choose roadside emergency, doorstep inspection, or wash bay slot.",
      },
      {
        title: "Share Vehicle & Patna Location",
        description: "Get matched with a verified technician near your neighborhood.",
      },
      {
        title: "Inspect & Pay Transparently",
        description: "Approve clear estimates before work begins — zero hidden charges.",
      },
    ],
    faqs: [
      {
        question: "Do you provide emergency roadside mechanic help in Patna?",
        answer:
          "Yes, Tycood provides roadside assistance for battery jumpstarts, flat tyres, and minor mechanical breakdowns across major Patna corridors.",
      },
      {
        question: "Can I request doorstep car wash or servicing via callback?",
        answer:
          "Yes, submit your car/bike model and Patna locality in the callback form or contact us on WhatsApp for quick scheduling.",
      },
    ],
  },
};

export const SERVICE_LIST = Object.values(TYCOOD_SERVICES);
