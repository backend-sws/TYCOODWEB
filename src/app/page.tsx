import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { AppDownloadActions } from "@/components/seo/app-download-actions";
import { HeroCinemaPlayer } from "@/features/marketing/components/hero-cinema-player";
import { PatnaMarquee } from "@/features/marketing/components/patna-marquee";
import { DrivingCarShowcase } from "@/features/marketing/components/driving-car-showcase";
import { ServicesZigzagRoute } from "@/features/marketing/components/services-zigzag-route";
import { ImpactAndReviews } from "@/features/marketing/components/impact-and-reviews";
import {
  CommuterCharacter,
  PartnerDriverCharacter,
  SupportAdvisorCharacter,
} from "@/features/marketing/components/tycood-characters";
import { FaqSection } from "@/features/showcase/components/faq-section";
import { LeadCaptureForm } from "@/features/leads/components/lead-capture-form";
import {
  HOME_FAQS,
  HOME_HOW_IT_WORKS,
  HOME_TRUST_HIGHLIGHTS,
} from "@/features/marketing/data/home.data";
import { constructMetadata } from "@/lib/seo/metadata";
import { getWhatsAppLink, siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Cab Booking, Parking, Logistics & Mechanic App in Patna, Bihar",
  description:
    "Tycood is Patna, Bihar's 4-in-1 mobility & vehicle care app for reliable cab booking, verified parking, intra-city logistics, and doorstep mechanic services. Download the app or request a callback.",
  path: "/",
  keywords: [
    "Tycood Patna",
    "cab booking Patna",
    "parking services Patna Bihar",
    "logistics mini truck Patna",
    "car mechanic Patna",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* 1. Light Mint-Soft Hero Section with Signature Background Watermark + Animated Effects Reel */}
      <div className="relative overflow-hidden bg-linear-to-b from-[#E9F7F5] via-[#F7FCFB] to-white pt-24 pb-14 sm:pt-28 sm:pb-20">
        <div className="bg-grid-teal pointer-events-none absolute inset-0 opacity-45" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-teal-300/20 blur-3xl"
        />
        <p
          aria-hidden="true"
          className="font-display pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 text-6xl font-black tracking-[0.2em] whitespace-nowrap text-brand/[0.035] select-none sm:text-8xl lg:text-[9.5rem]"
        >
          TYCOOD
        </p>

        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-bold text-brand shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Launching Across Patna, Bihar</span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                One App in Patna for{" "}
                <span className="bg-linear-to-r from-brand to-brand-secondary bg-clip-text text-transparent">
                  Cabs, Parking, Logistics &amp; Mechanic Care.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:mt-5 sm:text-lg">
                From Boring Road commutes and Patna Airport pickups to safe parking near
                Maurya Lok, tempo logistics, and roadside repairs — Tycood keeps Patna
                moving smoothly.
              </p>

              <AppDownloadActions className="mt-7 sm:mt-8" />

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700">
                <Link
                  href="#lead-callback"
                  className="inline-flex items-center gap-1.5 text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand-secondary"
                >
                  Request Free Callback
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="#services-grid" className="hover:text-brand">
                  Explore 4 Services
                </Link>
              </div>

              <dl className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-teal-100 bg-white/85 p-3.5 shadow-2xs backdrop-blur-sm min-[360px]:grid-cols-3 sm:mt-8 sm:p-4">
                <div>
                  <dt className="text-[10px] font-semibold text-slate-500 uppercase sm:text-[11px]">
                    Core Services
                  </dt>
                  <dd className="mt-0.5 text-sm font-extrabold text-brand min-[380px]:text-base sm:text-lg">
                    4-in-1 App
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold text-slate-500 uppercase sm:text-[11px]">
                    Launch City
                  </dt>
                  <dd className="mt-0.5 text-sm font-extrabold text-brand min-[380px]:text-base sm:text-lg">
                    Patna, BR
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold text-slate-500 uppercase sm:text-[11px]">
                    Support
                  </dt>
                  <dd className="mt-0.5 text-sm font-extrabold text-brand min-[380px]:text-base sm:text-lg">
                    24/7 Local
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <HeroCinemaPlayer />
            </div>
          </div>
        </Container>
      </div>

      {/* 2. Continuous Moving Patna Marquee Strip */}
      <PatnaMarquee />

      {/* 3. Driving Car Showcase (Full-Width Route + Roadside Characters) */}
      <DrivingCarShowcase />

      {/* 4. Trust Highlights Strip */}
      <div className="border-b border-teal-100 bg-white">
        <Container className="py-6 sm:py-8">
          <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {HOME_TRUST_HIGHLIGHTS.map((item, idx) => (
              <li key={item.title}>
                <ScrollReveal variant="fade-up" delayMs={idx * 75} className="h-full">
                  <div className="flex h-full flex-col items-start gap-2 rounded-2xl border border-teal-100 bg-mint-soft/70 p-3.5 sm:flex-row sm:gap-3 sm:p-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-2xs sm:h-9 sm:w-9">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground sm:text-sm">{item.title}</p>
                      <p className="mt-0.5 text-[11px] leading-4 text-slate-600 sm:text-xs sm:leading-5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* 5. Zig-Zag Connected Route for 4 Core Services */}
      <Container>
        <ServicesZigzagRoute />

        {/* 6. How Tycood Works (with Animated Patna Commuter Character) */}
        <Section headingId="how-it-works-heading" className="border-t border-teal-100">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <Badge tone="accent">Simple 3-Step Flow</Badge>
              <h2
                id="how-it-works-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                How Tycood Works in Patna
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
                Book rides, reserve parking, send goods, or call a doorstep mechanic in
                three simple steps.
              </p>
            </div>
            <div className="hidden sm:block">
              <CommuterCharacter />
            </div>
          </div>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {HOME_HOW_IT_WORKS.map((item, idx) => (
              <li key={item.step}>
                <ScrollReveal variant="fade-up" delayMs={idx * 90} className="h-full">
                  <Card className="h-full border-teal-100 bg-mint-soft/60">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-brand to-brand-secondary text-sm font-extrabold text-white shadow-sm">
                      {item.step}
                    </span>
                    <CardTitle className="mt-4">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </Card>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </Section>
      </Container>

      {/* 7. Patna Numbers & Customer Testimonials */}
      <ImpactAndReviews />

      <Container>
        {/* 8. Sleek Mobile App Preview Showcase */}
        <Section headingId="app-showcase-heading" className="border-t border-teal-100">
          <ScrollReveal variant="zoom-in">
            <div className="relative grid items-center gap-8 overflow-hidden rounded-[2rem] border border-teal-200/80 bg-linear-to-br from-mint-soft via-white to-mint p-5 shadow-sm sm:gap-10 sm:p-10 lg:grid-cols-12">
            <p
              aria-hidden="true"
              className="font-display pointer-events-none absolute -bottom-4 left-6 text-5xl font-black tracking-[0.18em] text-brand/[0.045] select-none sm:text-7xl"
            >
              TYCOOD APP
            </p>

            <div className="relative lg:col-span-7">
              <Badge tone="accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Tycood Mobile App Ready
              </Badge>
              <h2
                id="app-showcase-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              >
                Download Tycood on Android &amp; iOS — Built for Patna
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                One lightweight mobile app replaces four separate bookings. Compare fares,
                locate verified parking bays, dispatch mini-trucks, or call a doorstep
                mechanic in seconds.
              </p>
              <AppDownloadActions className="mt-7" />
            </div>

            <div className="relative lg:col-span-5">
              <div className="mx-auto max-w-xs rounded-[2.2rem] border-4 border-brand bg-brand p-3 shadow-2xl shadow-brand/20">
                <div className="rounded-[1.6rem] bg-white p-4">
                  <div className="flex items-center justify-between border-b border-teal-50 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-white">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-extrabold text-foreground">Tycood</span>
                    </div>
                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-[10px] font-bold text-brand">
                      Patna, BR
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {[
                      { name: "Cab Ride", img: "/images/tycood-cab-sedan.png", w: 193, h: 131 },
                      { name: "Parking", img: "/images/tycood-parking-map.png", w: 153, h: 139 },
                      {
                        name: "Logistics",
                        img: "/images/tycood-hero-mobility.jpg",
                        w: 1024,
                        h: 1010,
                      },
                      {
                        name: "Mechanic",
                        img: "/images/tycood-car-wash-mechanic.jpg",
                        w: 297,
                        h: 305,
                      },
                    ].map((tile) => (
                      <div
                        key={tile.name}
                        className="rounded-xl border border-teal-100 bg-mint-soft p-2.5 text-center"
                      >
                        <div className="flex h-12 items-center justify-center">
                          <Image
                            src={tile.img}
                            alt={tile.name}
                            width={tile.w}
                            height={tile.h}
                            className="h-full w-auto rounded-md object-contain"
                          />
                        </div>
                        <p className="mt-1.5 text-xs font-bold text-foreground">{tile.name}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-xl bg-brand p-3 text-white">
                    <p className="text-[11px] font-semibold text-teal-200">
                      PATNA EXPRESS SUPPORT
                    </p>
                    <p className="mt-0.5 text-xs font-bold">
                      Verified Partners • Live Tracking
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </Section>

        {/* 9. Partner Gradient Banner (with Animated Driver / Captain Character) */}
        <Section className="py-6">
          <ScrollReveal variant="fade-up">
            <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-r from-[#073A39] via-brand to-brand-secondary p-6 text-white shadow-lg sm:p-10">
              <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">
                <div className="max-w-xl">
                  <Badge tone="dark">Partner With Tycood in Patna</Badge>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Own a Cab, Parking Plot, Tempo, or Service Garage?
                  </h2>
                  <p className="mt-2.5 text-sm leading-6 text-teal-50 sm:text-base">
                    Join Tycood&apos;s launch partner network in Patna, Bihar and receive
                    consistent daily customer demand with zero complicated setup.
                  </p>
                  <div className="mt-6">
                    <LinkButton href="/partner" variant="light" size="lg">
                      Become a Partner
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </LinkButton>
                  </div>
                </div>
                <PartnerDriverCharacter />
              </div>
            </div>
          </ScrollReveal>
        </Section>

        {/* 10. FAQs */}
        <ScrollReveal variant="fade-up">
          <FaqSection items={HOME_FAQS} heading="Patna Launch & Service FAQs" />
        </ScrollReveal>

        {/* 11. Split Executive Lead Capture Section */}
        <Section
          id="lead-callback"
          headingId="lead-form-heading"
          className="relative overflow-hidden border-t border-teal-100"
        >
          <p
            aria-hidden="true"
            className="font-display pointer-events-none absolute right-0 bottom-2 text-5xl font-black tracking-[0.16em] text-brand/[0.035] select-none sm:text-7xl"
          >
            PATNA BIHAR
          </p>

          <div className="relative grid items-start gap-8 lg:grid-cols-12">
            <ScrollReveal variant="fade-left" className="space-y-5 lg:col-span-5">
              <div className="flex flex-col items-start gap-4 min-[420px]:flex-row min-[420px]:items-center">
                <SupportAdvisorCharacter />
                <div>
                  <Badge tone="accent">Instant Lead &amp; Support Desk</Badge>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                    Talk to Our Patna Team — Zero Login Needed
                  </h2>
                </div>
              </div>
              <p className="text-sm leading-6 text-slate-600 sm:text-base">
                Looking for an airport cab, monthly parking near Boring Road, business
                logistics, or mechanic help? Request a callback and our team will reach you
                fast.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-mint-soft p-4">
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-foreground">Fast Patna Callback</p>
                    <p className="text-xs text-slate-600">
                      Direct call or WhatsApp follow-up from our local desk.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-mint-soft p-4">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      100% Verified Local Partners
                    </p>
                    <p className="text-xs text-slate-600">
                      Upfront estimates before any ride, parking pass, or repair.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-secondary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Now
                </a>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-teal-200 bg-white px-4 text-sm font-semibold text-foreground hover:bg-mint-soft"
                >
                  <PhoneCall className="h-4 w-4 text-brand" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-right" delayMs={100} className="lg:col-span-7">
              <LeadCaptureForm sourcePage="/" />
            </ScrollReveal>
          </div>
        </Section>
      </Container>
    </>
  );
}
