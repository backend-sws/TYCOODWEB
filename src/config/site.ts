import type { SiteConfig } from "@/types";
import { env } from "@/lib/env";

export const siteConfig: SiteConfig = {
  name: env.NEXT_PUBLIC_SITE_NAME,
  shortName: "Tycood",
  tagline: "Cab Booking, Smart Parking, Logistics & Mechanic Services in Patna",
  description:
    "Tycood is Patna, Bihar's all-in-one mobility & vehicle care app for cab booking, verified parking spots, intra-city logistics, and doorstep mechanic services.",
  url: env.NEXT_PUBLIC_SITE_URL,
  city: "Patna",
  state: "Bihar",
  country: "IN",
  locale: "en_IN",
  language: "en",
  twitterHandle: "@tycoodapp",
  email: "support@tycood.com",
  phone: env.NEXT_PUBLIC_SUPPORT_PHONE,
  whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  playStoreUrl: env.NEXT_PUBLIC_PLAY_STORE_URL,
  appStoreUrl: env.NEXT_PUBLIC_APP_STORE_URL,
  ogImage: "/opengraph-image",
  lastUpdated: "2026-12-02T00:00:00.000Z",
  links: {
    x: "https://x.com/tycoodapp",
    instagram: "https://instagram.com/tycoodapp",
  },
};

export function getWhatsAppLink(customMessage?: string): string {
  const message =
    customMessage ??
    "Hi Tycood team, I would like a callback regarding Tycood services in Patna, Bihar.";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
