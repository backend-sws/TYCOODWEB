import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { title: "Cab Booking", href: "/services/cab-booking" },
  { title: "Parking", href: "/services/parking" },
  { title: "Logistics", href: "/services/logistics" },
  { title: "Mechanic", href: "/services/mechanic" },
  { title: "Partner", href: "/partner" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Services in Patna",
    items: [
      { title: "Cab Booking", href: "/services/cab-booking" },
      { title: "Smart Parking", href: "/services/parking" },
      { title: "Logistics & Tempo", href: "/services/logistics" },
      { title: "Mechanic & Car Wash", href: "/services/mechanic" },
    ],
  },
  {
    heading: "Company",
    items: [
      { title: "Partner With Tycood", href: "/partner" },
      { title: "About Tycood", href: "/about" },
      { title: "Contact & Callback", href: "/contact" },
      { title: "Sitemap", href: "/sitemap.xml" },
    ],
  },
  {
    heading: "Legal",
    items: [
      { title: "Privacy Policy", href: "/privacy-policy" },
      { title: "Terms of Service", href: "/terms" },
      { title: "Robots", href: "/robots.txt" },
    ],
  },
];
