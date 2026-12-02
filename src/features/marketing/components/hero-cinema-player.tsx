"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Car,
  ParkingSquare,
  Pause,
  Play,
  Truck,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { ServiceSlug } from "@/types";

interface ReelScene {
  id: ServiceSlug;
  code: string;
  title: string;
  location: string;
  metric: string;
  caption: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  coverMode: "cover" | "contain";
  icon: typeof Car;
}

const REEL_SCENES: ReelScene[] = [
  {
    id: "cab-booking",
    code: "01",
    title: "Cab Booking • Patna",
    location: "Boring Rd → Airport",
    metric: "4 min Pickup",
    caption: "Verified sedans & hatchbacks with upfront Patna fares",
    image: "/images/tycood-hero-mobility.jpg",
    alt: "Tycood white sedan driving along a glowing teal route in Patna",
    width: 1024,
    height: 1010,
    coverMode: "cover",
    icon: Car,
  },
  {
    id: "parking",
    code: "02",
    title: "Smart Parking • Patna",
    location: "Maurya Lok & Fraser Rd",
    metric: "12 Slots Free",
    caption: "Reserve safe hourly or monthly car & bike bays",
    image: "/images/tycood-parking-map.png",
    alt: "Tycood smart map pin highlighting verified parking in Patna",
    width: 153,
    height: 139,
    coverMode: "contain",
    icon: ParkingSquare,
  },
  {
    id: "logistics",
    code: "03",
    title: "Logistics & Tempo",
    location: "Patliputra → Kankarbagh",
    metric: "Live GPS Route",
    caption: "Express parcel & mini-truck delivery across Patna",
    image: "/images/tycood-cab-sedan.png",
    alt: "Tycood fleet vehicle ready for rapid intra-city transport",
    width: 193,
    height: 131,
    coverMode: "contain",
    icon: Truck,
  },
  {
    id: "mechanic",
    code: "04",
    title: "Mechanic & Foam Wash",
    location: "Bailey Rd & Danapur",
    metric: "18 min Dispatch",
    caption: "24/7 roadside jumpstart, repair & doorstep car wash",
    image: "/images/tycood-car-wash-mechanic.jpg",
    alt: "Tycood technician foam-washing and servicing a white car",
    width: 297,
    height: 305,
    coverMode: "contain",
    icon: Wrench,
  },
];

const SCENE_DURATION_MS = 4500;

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

export function HeroCinemaPlayer() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const paused = userPaused ?? prefersReducedMotion;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % REEL_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Ambient teal speed-streak & GPS particle canvas tuned for crisp light/mint surfaces
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const streaks = Array.from({ length: 20 }, (_, i) => ({
      x: (i * 47) % 600,
      y: 28 + ((i * 31) % 360),
      len: 28 + ((i * 19) % 58),
      speed: 1.2 + (i % 4) * 0.55,
      alpha: 0.2 + (i % 3) * 0.1,
    }));

    let rafId = 0;

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      for (const s of streaks) {
        if (!paused) {
          s.x += s.speed;
          if (s.x > width + s.len) {
            s.x = -s.len;
          }
        }
        const grad = ctx.createLinearGradient(s.x - s.len, s.y, s.x, s.y);
        grad.addColorStop(0, "rgba(30, 140, 132, 0)");
        grad.addColorStop(1, `rgba(30, 140, 132, ${s.alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(s.x - s.len, s.y);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(13, 92, 91, ${s.alpha + 0.15})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!paused) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [paused]);

  const activeScene = REEL_SCENES[sceneIndex];
  const ActiveIcon = activeScene.icon;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-teal-200/90 bg-white p-3.5 text-foreground shadow-2xl shadow-teal-950/10 sm:p-4",
        paused && "motion-paused"
      )}
    >
      {/* Top Light Telemetry Bar */}
      <div className="mb-3 flex items-center justify-between gap-2 px-1 text-[11px] font-bold text-brand">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-brand">
            <span
              className={cn(
                "h-2 w-2 rounded-full bg-emerald-500",
                !paused && "animate-pulse"
              )}
              aria-hidden="true"
            />
            LIVE REEL
          </span>
          <span className="hidden text-slate-600 sm:inline">
            TYCOOD PATNA • 0{sceneIndex + 1} / 04
          </span>
        </div>

        <button
          type="button"
          onClick={() => setUserPaused(!paused)}
          aria-label={paused ? "Play service showcase reel" : "Pause service showcase reel"}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-teal-200 bg-mint-soft px-3 text-[11px] font-bold text-brand transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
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

      {/* Viewport with Canvas Speed Effects + Ken Burns Visual */}
      <div className="relative h-[280px] overflow-hidden rounded-3xl border border-teal-100 bg-linear-to-br from-mint via-mint-soft to-white sm:h-[385px]">
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Subtle glowing scan sweep */}
        <div
          aria-hidden="true"
          className="animate-tycood-scan pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-linear-to-b from-transparent via-teal-400/20 to-transparent"
        />

        {REEL_SCENES.map((scene, idx) => {
          const isCurrent = idx === sceneIndex;
          return (
            <div
              key={scene.id}
              aria-hidden={!isCurrent}
              className={cn(
                "absolute inset-0 flex items-center justify-center transition-opacity duration-700",
                isCurrent ? "z-10 opacity-100" : "z-0 opacity-0"
              )}
            >
              {scene.coverMode === "cover" ? (
                <Image
                  src={scene.image}
                  alt={scene.alt}
                  width={scene.width}
                  height={scene.height}
                  priority={idx === 0}
                  className={cn(
                    "h-full w-full object-cover",
                    isCurrent && "animate-tycood-kenburns"
                  )}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-10">
                  <div className="animate-tycood-float flex h-56 w-56 items-center justify-center rounded-3xl border border-teal-200/80 bg-white p-5 shadow-xl shadow-teal-900/10 sm:h-64 sm:w-64">
                    <Image
                      src={scene.image}
                      alt={scene.alt}
                      width={scene.width}
                      height={scene.height}
                      className="h-full w-full rounded-2xl object-contain"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Bottom readability fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-linear-to-t from-brand-dark/90 via-brand-dark/45 to-transparent"
        />

        {/* Floating Live Telemetry Pill Top-Left */}
        <div className="animate-tycood-float absolute top-4 left-4 z-30 flex items-center gap-2.5 rounded-2xl border border-teal-200/70 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-md">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white">
            <ActiveIcon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="text-xs font-bold text-foreground">{activeScene.metric}</p>
            <p className="text-[11px] font-medium text-brand">{activeScene.location}</p>
          </div>
        </div>

        {/* Bottom HUD Info + Service Link */}
        <div className="absolute inset-x-4 bottom-4 z-30 flex items-end justify-between gap-3 text-white">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-teal-200 uppercase">
              Scene {activeScene.code} • {activeScene.title}
            </p>
            <p className="mt-1 max-w-xs text-sm font-semibold text-white">
              {activeScene.caption}
            </p>
          </div>
          <Link
            href={`/services/${activeScene.id}`}
            className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-xl bg-white px-3.5 text-xs font-bold text-brand shadow-md transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Open
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 4-Chapter Interactive Timeline Scrubber */}
      <div className="mt-3 grid grid-cols-4 gap-2">
        {REEL_SCENES.map((scene, idx) => {
          const active = idx === sceneIndex;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => setSceneIndex(idx)}
              aria-current={active ? "step" : undefined}
              className={cn(
                "group rounded-xl border px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                active
                  ? "border-brand bg-brand text-white"
                  : "border-teal-100 bg-mint-soft text-slate-700 hover:border-teal-300 hover:bg-mint"
              )}
            >
              <div
                className={cn(
                  "h-1 w-full overflow-hidden rounded-full",
                  active ? "bg-white/25" : "bg-teal-200/70"
                )}
              >
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    active
                      ? "w-full bg-teal-200"
                      : idx < sceneIndex
                        ? "w-full bg-brand-secondary/60"
                        : "w-0"
                  )}
                />
              </div>
              <p className="mt-1.5 truncate text-[11px] font-bold">
                {scene.code}.{" "}
                {scene.id === "cab-booking"
                  ? "Cab"
                  : scene.id.charAt(0).toUpperCase() + scene.id.slice(1)}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
