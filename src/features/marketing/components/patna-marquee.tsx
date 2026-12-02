"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

const MARQUEE_ITEMS = [
  "Boring Road • Fast Cab Pickups",
  "Maurya Lok • Verified Smart Parking",
  "Bailey Road • Patna Airport Drops",
  "Kankarbagh • 24/7 Roadside Mechanic",
  "Patliputra • Mini-Truck Logistics",
  "Patna Junction • Upfront Fares",
  "Fraser Road • Hourly & Monthly Parking",
  "Danapur • Foam Car Wash & Servicing",
];

export function PatnaMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={cn(
        "relative border-y border-teal-600/20 bg-linear-to-r from-brand via-brand-secondary to-brand py-3.5 text-white",
        paused && "motion-paused"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-brand shadow-2xs sm:gap-2 sm:px-3 sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 sm:h-2 sm:w-2" aria-hidden="true" />
          PATNA LIVE
        </span>

        <div className="marquee-wrapper relative flex-1 overflow-hidden">
          <div className="animate-tycood-marquee flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                aria-hidden={idx >= MARQUEE_ITEMS.length}
                className="inline-flex items-center gap-3 text-xs font-semibold tracking-wide text-teal-50 sm:text-sm"
              >
                <span>{item}</span>
                <span className="text-teal-200/80" aria-hidden="true">
                  &bull;
                </span>
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Play Patna service ticker" : "Pause Patna service ticker"}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              Play
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              Pause
            </>
          )}
        </button>
      </div>
    </div>
  );
}
