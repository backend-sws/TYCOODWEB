"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  MapPin,
  ParkingSquare,
  Truck,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SERVICE_LIST } from "@/features/services/data/services.data";
import { cn } from "@/lib/cn";
import type { ServiceSlug } from "@/types";

const SERVICE_ICONS: Record<ServiceSlug, typeof Car> = {
  "cab-booking": Car,
  parking: ParkingSquare,
  logistics: Truck,
  mechanic: Wrench,
};

const SERVICE_TAGLINES: Record<ServiceSlug, string> = {
  "cab-booking": "City Rides • Airport Drops • Outstation",
  parking: "Hourly Markets • Monthly Residential Bays",
  logistics: "2W Express • 3W Loader • Mini-Truck",
  mechanic: "Roadside Help • Servicing • Foam Wash",
};

const SERVICE_STAGE_CHIPS: Record<ServiceSlug, string> = {
  "cab-booking": "4 min Avg Pickup • Boring Rd",
  parking: "CCTV Verified • Maurya Lok",
  logistics: "Live GPS Tracking • Patliputra",
  mechanic: "18 min Roadside Dispatch",
};

const STORY_NARRATIVES: Record<ServiceSlug, string> = {
  "cab-booking": "Chapter 1 • Morning ride from Boring Road with upfront fare",
  parking: "Chapter 2 • Park safely at Maurya Lok without circling",
  logistics: "Chapter 3 • Dispatch parcels & mini-trucks across Patna",
  mechanic: "Chapter 4 • Doorstep wash & roadside mechanic care",
};

// Rounded serpentine S-curve path in 1000x1600 coordinate space
const S_CURVE_PATH =
  "M 500 30 C 500 105, 420 120, 420 200 C 420 280, 500 320, 500 400 C 500 480, 580 520, 580 600 C 580 680, 500 720, 500 800 C 500 880, 420 920, 420 1000 C 420 1080, 500 1120, 500 1200 C 500 1280, 580 1320, 580 1400 C 580 1480, 500 1515, 500 1570";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function ServicesZigzagRoute() {
  const routeContainerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const mobileCarRef = useRef<HTMLDivElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);

  const [activeStop, setActiveStop] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const container = routeContainerRef.current;
    const pathEl = pathRef.current;
    const progressEl = progressPathRef.current;
    if (!container || !pathEl) return;

    const totalLen = pathEl.getTotalLength();
    if (progressEl) {
      progressEl.style.strokeDasharray = `${totalLen}`;
      progressEl.style.strokeDashoffset = `${totalLen}`;
    }

    let rafId = 0;

    const updateCarOnScroll = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight;

      // Map scroll position through the route container cleanly from 0 -> 1
      const startY = viewportH * 0.65;
      const rawProgress = (startY - rect.top) / Math.max(rect.height, 1);
      const progress = Math.min(1, Math.max(0, rawProgress));

      const nextStop = Math.min(3, Math.floor(progress * 4));
      setActiveStop((prev) => (prev === nextStop ? prev : nextStop));

      if (progressEl) {
        progressEl.style.strokeDashoffset = `${totalLen * (1 - progress)}`;
      }

      if (mobileCarRef.current) {
        mobileCarRef.current.style.top = `${progress * 94}%`;
      }

      if (carRef.current && rect.width > 0 && rect.height > 0) {
        const effectiveProgress = prefersReducedMotion ? (nextStop + 0.5) / 4 : progress;
        const dist = effectiveProgress * totalLen;
        const pt = pathEl.getPointAtLength(dist);
        const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, dist + 6));
        const ptBehind = pathEl.getPointAtLength(Math.max(0, dist - 6));

        const dxPx = (ptAhead.x - ptBehind.x) * (rect.width / 1000);
        const dyPx = (ptAhead.y - ptBehind.y) * (rect.height / 1600);
        const angleDeg = (Math.atan2(dyPx, dxPx) * 180) / Math.PI;

        const leftPct = (pt.x / 1000) * 100;
        const topPct = (pt.y / 1600) * 100;

        carRef.current.style.left = `${leftPct}%`;
        carRef.current.style.top = `${topPct}%`;
        carRef.current.style.transform = `translate(-50%, -50%) rotate(${angleDeg}deg)`;
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateCarOnScroll);
      }
    };

    updateCarOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const currentService = SERVICE_LIST[activeStop];

  return (
    <Section
      id="services-grid"
      headingId="services-heading"
      className="relative overflow-hidden"
    >
      <p
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-4 right-0 text-5xl font-black tracking-[0.16em] text-brand/[0.04] select-none sm:text-7xl lg:text-8xl"
      >
        SERVICES
      </p>

      <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <Badge tone="accent">Scroll-Guided Story Route • Patna</Badge>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Built for Every Mile &amp; Vehicle Need
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Scroll down to follow the Tycood car along our winding Patna route — from
            morning cab pickups to parking, logistics, and doorstep mechanic care.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-mint-soft px-3.5 py-1.5 text-xs font-bold text-brand">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {STORY_NARRATIVES[currentService.slug]}
          </span>
          <LinkButton href="/partner" variant="secondary" size="sm" className="w-fit">
            Partner With Us
          </LinkButton>
        </div>
      </div>

      {/* Scroll-Driven Rounded S-Curve Route Container */}
      <div ref={routeContainerRef} className="relative mt-12">
        {/* Desktop Rounded S-Curve Highway SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 1600"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
        >
          {/* Soft outer road bed */}
          <path
            d={S_CURVE_PATH}
            fill="none"
            stroke="#D7F1ED"
            strokeWidth="28"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Base asphalt-teal road track */}
          <path
            ref={pathRef}
            d={S_CURVE_PATH}
            fill="none"
            stroke="#0D5C5B"
            strokeOpacity="0.22"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Glowing scroll-progress trail */}
          <path
            ref={progressPathRef}
            d={S_CURVE_PATH}
            fill="none"
            stroke="#1E8C84"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center dashed road markings */}
          <path
            d={S_CURVE_PATH}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="2.5"
            strokeDasharray="12 14"
            strokeLinecap="round"
          />
        </svg>

        {/* Scroll-Driven Top-Down White Tycood Car (Desktop S-Curve) */}
        <div
          ref={carRef}
          aria-hidden="true"
          style={{ left: "50%", top: "2%" }}
          className="pointer-events-none absolute z-30 hidden h-12 w-16 will-change-transform lg:block"
        >
          {/* Headlight glow forward */}
          <div className="absolute top-1/2 -right-5 h-7 w-8 -translate-y-1/2 rounded-r-full bg-teal-300/60 blur-[3px]" />
          <svg
            viewBox="0 0 64 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full drop-shadow-[0_6px_12px_rgba(7,26,26,0.35)]"
          >
            {/* Wheels */}
            <rect x="10" y="2" width="12" height="5" rx="2" fill="#0B1F1E" />
            <rect x="42" y="2" width="12" height="5" rx="2" fill="#0B1F1E" />
            <rect x="10" y="33" width="12" height="5" rx="2" fill="#0B1F1E" />
            <rect x="42" y="33" width="12" height="5" rx="2" fill="#0B1F1E" />
            {/* Car chassis pointing RIGHT (0 deg) */}
            <rect
              x="4"
              y="5"
              width="56"
              height="30"
              rx="11"
              fill="#FFFFFF"
              stroke="#0D5C5B"
              strokeWidth="2"
            />
            {/* Roof & Windshield */}
            <rect x="14" y="9" width="28" height="22" rx="6" fill="#0D5C5B" />
            <rect x="19" y="11" width="14" height="18" rx="4" fill="#1E8C84" />
            {/* Front Headlights */}
            <rect x="55" y="8" width="4" height="6" rx="1.5" fill="#9CE3DA" />
            <rect x="55" y="26" width="4" height="6" rx="1.5" fill="#9CE3DA" />
            {/* Rear Taillights */}
            <rect x="5" y="9" width="3" height="6" rx="1.5" fill="#EF4444" />
            <rect x="5" y="25" width="3" height="6" rx="1.5" fill="#EF4444" />
          </svg>
        </div>

        {/* Mobile/Tablet Left Rounded Track + Moving Car */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-3 w-1.5 rounded-full bg-mint lg:hidden"
        >
          <div
            ref={mobileCarRef}
            style={{ top: "0%" }}
            className="absolute -left-2.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-md"
          >
            <Car className="h-3 w-3" />
          </div>
        </div>

        <div className="relative z-20 space-y-7 sm:space-y-12 lg:space-y-20">
          {SERVICE_LIST.map((service, index) => {
            const Icon = SERVICE_ICONS[service.slug];
            const isEven = index % 2 === 1;
            const isActive = activeStop === index;
            const stepNumber = `0${index + 1}`;

            return (
              <div
                key={service.slug}
                className="relative pl-9 sm:pl-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-16 lg:pl-0"
              >
                {/* Mobile Milestone Pin */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-display absolute top-3 left-0 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[10px] font-extrabold shadow-md transition-colors sm:top-5 sm:h-10 sm:w-10 sm:border-4 sm:text-xs lg:hidden",
                    isActive
                      ? "bg-brand text-white"
                      : "bg-mint text-brand"
                  )}
                >
                  {stepNumber}
                </span>

                {/* Desktop Center Route Milestone Pin */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:flex lg:flex-col lg:items-center",
                    isEven ? "left-[58%]" : "left-[42%]"
                  )}
                >
                  <span
                    className={cn(
                      "font-display inline-flex h-11 w-11 items-center justify-center rounded-full border-4 border-white text-xs font-extrabold shadow-lg transition-all duration-300",
                      isActive
                        ? "scale-110 bg-linear-to-br from-brand to-brand-secondary text-white ring-4 ring-teal-200/70"
                        : "bg-white text-brand ring-2 ring-teal-200"
                    )}
                  >
                    {stepNumber}
                  </span>
                </div>

                {/* Visual Stage Column (Alternates Left / Right) */}
                <div
                  className={cn(
                    "lg:col-span-6",
                    isEven ? "lg:order-2 lg:pl-14" : "lg:order-1 lg:pr-14"
                  )}
                >
                  <ScrollReveal variant={isEven ? "fade-right" : "fade-left"}>
                  <div
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border bg-linear-to-br from-mint via-mint-soft to-white p-3.5 transition-all duration-300 sm:rounded-[2rem] sm:p-7",
                      isActive
                        ? "border-brand-secondary shadow-xl shadow-brand/15 ring-2 ring-teal-200"
                        : "border-teal-200/80 shadow-md shadow-teal-950/5 hover:-translate-y-1 hover:shadow-xl"
                    )}
                  >
                    <div className="bg-grid-teal pointer-events-none absolute inset-0 opacity-45" />

                    <div className="relative flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-brand shadow-2xs sm:gap-2 sm:px-3 sm:py-1 sm:text-xs">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {service.shortName}
                      </span>
                      <span className="rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-bold text-white sm:px-3 sm:py-1 sm:text-[11px]">
                        {SERVICE_STAGE_CHIPS[service.slug]}
                      </span>
                    </div>

                    <div className="relative flex h-32 items-center justify-center rounded-xl border border-teal-100 bg-white/95 p-3 shadow-inner sm:h-60 sm:rounded-2xl sm:p-4">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        width={service.image.width}
                        height={service.image.height}
                        className="h-full w-auto rounded-lg object-contain transition-transform duration-300 group-hover:scale-105 sm:rounded-xl"
                      />
                    </div>

                    <div className="relative mt-3 hidden flex-wrap items-center gap-1.5 sm:mt-4 sm:flex">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                      {service.patnaAreas.slice(0, 4).map((area) => (
                        <span
                          key={area}
                          className="rounded-full border border-teal-100 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                  </ScrollReveal>
                </div>

                {/* Content Story Column (Alternates Right / Left) */}
                <div
                  className={cn(
                    "mt-3 lg:col-span-6 lg:mt-0",
                    isEven ? "lg:order-1 lg:pr-14" : "lg:order-2 lg:pl-14"
                  )}
                >
                  <ScrollReveal variant={isEven ? "fade-left" : "fade-right"} delayMs={100}>
                  <div
                    className={cn(
                      "rounded-2xl border bg-white p-4 transition-all duration-300 sm:rounded-3xl sm:p-8",
                      isActive
                        ? "border-brand-secondary/70 shadow-lg shadow-brand/10"
                        : "border-teal-100 shadow-xs"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] font-bold tracking-wider text-brand-secondary uppercase sm:text-xs">
                        Stop {stepNumber} &bull; {SERVICE_TAGLINES[service.slug]}
                      </p>
                      {isActive ? (
                        <span className="rounded-full bg-mint px-2.5 py-0.5 text-[10px] font-extrabold text-brand uppercase">
                          Car Passing Here
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-foreground sm:mt-2 sm:text-3xl">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600 sm:mt-3 sm:text-base sm:leading-6">
                      {service.heroSubheadline}
                    </p>

                    <ul className="mt-3.5 grid grid-cols-2 gap-1.5 sm:mt-5 sm:gap-2.5">
                      {service.offerings.slice(0, 4).map((offering) => (
                        <li
                          key={offering.title}
                          className="flex items-start gap-1.5 rounded-xl bg-mint-soft/80 px-2.5 py-1.5 text-[11px] font-semibold text-foreground sm:gap-2 sm:px-3 sm:py-2 sm:text-xs"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3 w-3 shrink-0 text-brand sm:h-3.5 sm:w-3.5"
                            aria-hidden="true"
                          />
                          <span>{offering.title}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-teal-50 pt-3 sm:mt-6 sm:gap-3 sm:pt-5">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-brand px-4 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brand-secondary sm:min-h-11 sm:gap-2 sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        Explore {service.shortName}
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="#lead-callback"
                        className="inline-flex min-h-10 items-center px-2 text-xs font-bold text-brand underline decoration-brand/35 underline-offset-4 hover:text-brand-secondary sm:min-h-11 sm:px-3"
                      >
                        Request Callback
                      </Link>
                    </div>
                  </div>
                  </ScrollReveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
