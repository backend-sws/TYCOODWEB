import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Smartphone,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { footerNav } from "@/config/navigation";
import { getWhatsAppLink, siteConfig } from "@/config/site";

const PATNA_ZONES = [
  "Boring Road",
  "Bailey Road",
  "Kankarbagh",
  "Maurya Lok",
  "Fraser Road",
  "Patna Junction",
  "Patna Airport",
  "Danapur",
];

export function SiteFooter() {
  return (
    <footer className="mt-8 rounded-t-[2rem] border-t border-teal-100 bg-mint-soft pt-10 pb-8 text-slate-700 sm:rounded-t-[2.5rem] sm:pt-12">
      <Container>
        {/* Top Brand-Teal Pre-Footer Spotlight Card (dot grid on separate child layer so gradient renders!) */}
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#073A39] via-brand to-brand-secondary p-6 text-white shadow-xl shadow-brand/15 sm:p-10">
          <div
            aria-hidden="true"
            className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45"
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-bold tracking-wider text-teal-50 uppercase backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
                Tycood Mobile App • Patna, Bihar
              </p>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Move Faster Across Patna With One App
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-teal-50/90">
                Download Tycood on Android &amp; iOS or ping our Patna team directly on
                WhatsApp for rides, parking, logistics, or mechanic help.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={siteConfig.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-brand shadow-sm transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Smartphone className="h-4 w-4 text-brand" aria-hidden="true" />
                  Google Play
                </a>
                <a
                  href={siteConfig.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/35 bg-white/15 px-4 text-xs font-bold text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Smartphone className="h-4 w-4 text-teal-100" aria-hidden="true" />
                  App Store
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-[#052928]/70 px-4 text-xs font-bold text-white transition-colors hover:bg-[#052928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  WhatsApp Desk
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-black/20 p-5 backdrop-blur-sm lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-teal-100 uppercase">
                Active Launch Zones in Patna
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {PATNA_ZONES.map((zone) => (
                  <li
                    key={zone}
                    className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white"
                  >
                    {zone}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Editorial Links & Direct Contact Grid */}
        <div className="mt-12 grid gap-10 border-b border-teal-200/70 pb-10 sm:mt-14 sm:grid-cols-2 sm:pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-secondary text-white shadow-sm">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
              {siteConfig.description}
            </p>

            <div className="mt-5 flex flex-col gap-2.5 text-sm font-medium">
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="inline-flex w-fit items-center gap-2 text-brand transition-colors hover:text-brand-secondary"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex w-fit items-center gap-2 text-brand transition-colors hover:text-brand-secondary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h2 className="text-xs font-bold tracking-wider text-brand uppercase">
                  {group.heading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex min-h-8 items-center gap-1 font-medium transition-colors hover:text-brand"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Signature Oversized Light-Teal Watermark */}
        <div
          aria-hidden="true"
          className="overflow-hidden py-5 text-center select-none"
        >
          <p className="font-display bg-linear-to-b from-brand/15 to-brand/[0.03] bg-clip-text text-4xl font-black tracking-[0.16em] text-transparent sm:text-7xl lg:text-8xl">
            TYCOOD PATNA
          </p>
        </div>

        {/* Bottom Legal & Location Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-teal-200/70 pt-6 text-center text-xs text-slate-600 sm:flex-row sm:text-left">
          <p>
            &copy; 2026 {siteConfig.name}. Built for {siteConfig.city}, {siteConfig.state}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-medium">
            <Link href="/privacy-policy" className="hover:text-brand">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-brand">
              Terms of Service
            </Link>
            <Link href="/sitemap.xml" className="hover:text-brand">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
