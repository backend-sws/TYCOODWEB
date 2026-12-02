"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  ParkingSquare,
  Pause,
  Play,
  Truck,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import type { ServiceSlug } from "@/types";

interface JourneyStop {
  id: ServiceSlug;
  step: string;
  label: string;
  patnaSpot: string;
  summary: string;
  eta: string;
  icon: typeof Car;
}

const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: "cab-booking",
    step: "01",
    label: "Cab Pickup",
    patnaSpot: "Boring Road → Patna Airport",
    summary:
      "Start your morning with a verified Tycood cab at upfront fares — no surge surprises or last-minute cancellations.",
    eta: "4 min pickup",
    icon: Car,
  },
  {
    id: "parking",
    step: "02",
    label: "Smart Parking",
    patnaSpot: "Maurya Lok & Fraser Road",
    summary:
      "Drive to busy commercial markets and reserve a safe, CCTV-monitored hourly or monthly parking bay before arriving.",
    eta: "12 slots free",
    icon: ParkingSquare,
  },
  {
    id: "logistics",
    step: "03",
    label: "Logistics Dispatch",
    patnaSpot: "Patliputra → Kankarbagh",
    summary:
      "Send parcels, shop stock, or home-shifting loads via verified 3-wheelers and mini-trucks with live GPS tracking.",
    eta: "Live tracking",
    icon: Truck,
  },
  {
    id: "mechanic",
    step: "04",
    label: "Mechanic & Wash",
    patnaSpot: "Bailey Road & Danapur",
    summary:
      "Need roadside jumpstart, puncture help, or a foam car wash? Verified Tycood technicians reach you fast.",
    eta: "18 min ETA",
    icon: Wrench,
  },
];

export function DrivingCarShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeStop = JOURNEY_STOPS[activeIndex];

  return (
    <section
      aria-labelledby="driving-route-heading"
      className={cn(
        "relative overflow-hidden border-b border-teal-100 bg-linear-to-b from-mint-soft to-white py-14 text-foreground sm:py-20",
        paused && "motion-paused"
      )}
    >
      <div className="bg-grid-teal pointer-events-none absolute inset-0 opacity-40" />
      <p
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-6 right-4 text-5xl font-black tracking-[0.18em] text-brand/[0.04] select-none sm:text-7xl lg:text-8xl"
      >
        TYCOOD ROUTE
      </p>

      <Container className="relative">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Badge tone="accent">One Connected Route Across Patna</Badge>
            <h2
              id="driving-route-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Follow Your Vehicle&apos;s Journey With Tycood
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-base">
              From your morning ride to parking, goods delivery, and doorstep car care —
              one mobility network built for Patna.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? "Play car route animation" : "Pause car route animation"}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl border border-teal-200 bg-white px-4 text-xs font-bold text-brand shadow-2xs transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Play Route
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Pause Route
              </>
            )}
          </button>
        </div>

        {/* Light Glass Route Container */}
        <div className="relative mt-8 rounded-2xl border border-teal-200/80 bg-white p-3.5 shadow-xl shadow-teal-950/5 sm:mt-10 sm:rounded-3xl sm:p-8">
          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {JOURNEY_STOPS.map((stop, idx) => {
              const Icon = stop.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "group flex min-h-12 flex-col items-start rounded-xl border p-2.5 text-left transition-colors sm:rounded-2xl sm:p-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                    isActive
                      ? "border-brand bg-brand text-white shadow-md shadow-brand/20"
                      : "border-teal-100 bg-mint-soft text-foreground hover:border-brand-secondary/60 hover:bg-mint"
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-1.5">
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-lg sm:h-8 sm:w-8",
                        isActive ? "bg-white/20 text-white" : "bg-white text-brand shadow-2xs"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold sm:px-2.5 sm:text-[11px]",
                        isActive ? "bg-white/20 text-teal-50" : "bg-mint text-brand"
                      )}
                    >
                      {stop.eta}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-2 text-xs font-bold sm:mt-3 sm:text-sm",
                      isActive ? "text-white" : "text-foreground"
                    )}
                  >
                    {stop.step}. {stop.label}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 text-[11px] sm:text-xs",
                      isActive ? "text-teal-100" : "text-slate-600"
                    )}
                  >
                    {stop.patnaSpot}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Full-Width Highway Track with Roadside Human Characters + Forward-Facing Driving Sedan */}
          <div
            aria-hidden="true"
            className="highway-track relative mt-7 h-32 overflow-hidden rounded-2xl border border-teal-300/40 bg-linear-to-r from-[#073A39] via-brand to-[#073A39] shadow-inner sm:h-36"
          >
            {/* Roadside footpath strip */}
            <div className="absolute inset-x-0 top-0 h-14 border-b border-teal-300/20 bg-linear-to-b from-mint-soft/15 to-transparent" />

            {/* 4 Animated Human Characters Standing at Patna Checkpoints */}
            <div className="absolute inset-x-4 top-2 grid grid-cols-4 items-end gap-2 sm:inset-x-10">
              {/* 1. Rider waving for Cab */}
              <div className="flex items-end gap-1.5">
                <svg viewBox="0 0 44 54" className="h-12 w-10 shrink-0">
                  <rect x="16" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="23" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="14" y="18" width="16" height="18" rx="6" fill="#9CE3DA" />
                  <g className="animate-tycood-wave">
                    <path d="M14 22L5 12" stroke="#9CE3DA" strokeWidth="4.5" strokeLinecap="round" />
                    <circle cx="5" cy="11" r="2.5" fill="#F2C6A0" />
                  </g>
                  <circle cx="22" cy="10" r="6" fill="#F2C6A0" />
                  <path d="M16 9C16 5 28 5 28 9" fill="#0B1F1E" />
                </svg>
                <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-teal-100 sm:inline">
                  Cab Rider
                </span>
              </div>

              {/* 2. Parking Attendant */}
              <div className="flex items-end gap-1.5">
                <svg viewBox="0 0 44 54" className="animate-tycood-bob h-12 w-10 shrink-0">
                  <rect x="16" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="23" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="14" y="18" width="16" height="18" rx="6" fill="#FFFFFF" />
                  <rect x="31" y="10" width="9" height="11" rx="2" fill="#9CE3DA" />
                  <text x="33.5" y="18" fill="#0D5C5B" fontSize="8" fontWeight="bold">P</text>
                  <circle cx="22" cy="10" r="6" fill="#EBB98E" />
                  <path d="M15 8H29V10H15V8Z" fill="#1E8C84" />
                </svg>
                <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-teal-100 sm:inline">
                  Parking Host
                </span>
              </div>

              {/* 3. Logistics Delivery Partner */}
              <div className="flex items-end gap-1.5">
                <svg viewBox="0 0 44 54" className="animate-tycood-bob h-12 w-10 shrink-0">
                  <rect x="16" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="23" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="14" y="18" width="16" height="18" rx="6" fill="#1E8C84" />
                  <rect x="26" y="20" width="11" height="10" rx="2" fill="#FDE68A" />
                  <circle cx="22" cy="10" r="6" fill="#F2C6A0" />
                  <path d="M16 9C16 5 28 5 28 9" fill="#0B1F1E" />
                </svg>
                <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-teal-100 sm:inline">
                  Logistics
                </span>
              </div>

              {/* 4. Mechanic Technician */}
              <div className="flex items-end gap-1.5">
                <svg viewBox="0 0 44 54" className="h-12 w-10 shrink-0">
                  <rect x="16" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="23" y="34" width="5" height="16" rx="2.5" fill="#0B1F1E" />
                  <rect x="14" y="18" width="16" height="18" rx="6" fill="#0D5C5B" stroke="#9CE3DA" strokeWidth="1" />
                  <g className="animate-tycood-wave">
                    <path d="M30 22L38 14" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />
                  </g>
                  <circle cx="22" cy="10" r="6" fill="#EBB98E" />
                  <path d="M15 8C15 4 29 4 29 8Z" fill="#9CE3DA" />
                </svg>
                <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-teal-100 sm:inline">
                  Mechanic
                </span>
              </div>
            </div>

            {/* Asphalt Road Lane */}
            <div className="absolute inset-x-0 bottom-0 h-16 border-t border-teal-300/35 bg-[#062423]" />

            {/* Moving dashed center line */}
            <div className="animate-tycood-road absolute bottom-7 left-0 flex w-[140%] gap-8">
              {Array.from({ length: 28 }).map((_, i) => (
                <span key={i} className="h-1 w-8 shrink-0 rounded-full bg-teal-200/65" />
              ))}
            </div>

            {/* Forward-Facing White Tycood Sedan Driving Left -> Right Across Entire Track */}
            <div className="animate-tycood-car absolute bottom-3 left-0 w-40 will-change-transform sm:w-48">
              {/* Headlight beam pointing forward (RIGHT) */}
              <div className="absolute top-5 -right-10 h-6 w-14 rounded-r-full bg-linear-to-r from-teal-200/75 to-transparent blur-[2px]" />
              <svg
                viewBox="0 0 190 66"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
              >
                {/* Ground shadow */}
                <ellipse cx="94" cy="60" rx="76" ry="5" fill="#020E0E" fillOpacity="0.6" />
                {/* Sedan body unmistakably facing RIGHT (compact rear trunk left, long sloping hood right) */}
                <path
                  d="M14 40C14 33 17 26 24 23L34 21L52 9C57 6 65 5 77 5H100C112 5 121 9 132 22L166 26C174 28 179 33 179 40V46C179 49 176 51 172 51H20C16 51 14 49 14 46V40Z"
                  fill="#FFFFFF"
                />
                {/* Teal side stripe */}
                <path d="M18 39H174L172 43H16L18 39Z" fill="#1E8C84" />
                {/* Cabin Windows */}
                <path
                  d="M44 22L57 10C61 8 67 7 76 7H98C108 7 115 10 124 22H44Z"
                  fill="#0D5C5B"
                />
                {/* Window pillar */}
                <rect x="81" y="7" width="5" height="15" fill="#FFFFFF" />
                {/* Front Headlight (RIGHT) */}
                <path d="M167 30H177C178 32 178 35 176 36H165L167 30Z" fill="#9CE3DA" />
                {/* Rear Tail Light (LEFT) */}
                <rect x="14" y="30" width="7" height="6" rx="2" fill="#EF4444" />

                {/* Rear Wheel with rotating spokes */}
                <g className="animate-tycood-wheel">
                  <circle cx="48" cy="51" r="11" fill="#0B1F1E" />
                  <circle cx="48" cy="51" r="6" fill="#9CE3DA" />
                  <path d="M48 45V57M42 51H54" stroke="#0B1F1E" strokeWidth="1.6" />
                </g>

                {/* Front Wheel with rotating spokes */}
                <g className="animate-tycood-wheel">
                  <circle cx="142" cy="51" r="11" fill="#0B1F1E" />
                  <circle cx="142" cy="51" r="6" fill="#9CE3DA" />
                  <path d="M142 45V57M136 51H148" stroke="#0B1F1E" strokeWidth="1.6" />
                </g>
              </svg>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-teal-100 bg-mint-soft p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold tracking-wider text-brand uppercase">
                Active Stage {activeStop.step} &bull; {activeStop.patnaSpot}
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-700 sm:text-base">
                {activeStop.summary}
              </p>
            </div>
            <Link
              href={`/services/${activeStop.id}`}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Explore {activeStop.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
