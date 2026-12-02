"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  ParkingSquare,
  PhoneCall,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { getWhatsAppLink, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

const MOBILE_SERVICES = [
  { title: "Cab Booking", href: "/services/cab-booking", icon: Car },
  { title: "Smart Parking", href: "/services/parking", icon: ParkingSquare },
  { title: "Logistics & Tempo", href: "/services/logistics", icon: Truck },
  { title: "Mechanic & Wash", href: "/services/mechanic", icon: Wrench },
];

export function MobileNavMenu() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openMenu = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMounted(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setVisible(true);
      });
    });
  }, []);

  const closeMenu = useCallback(() => {
    setVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (dialog && dialog.open) {
        dialog.close();
      }
      setMounted(false);
    }, 280);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={openMenu}
        aria-expanded={mounted}
        aria-controls="tycood-mobile-drawer"
        aria-label="Open menu"
        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-teal-200 bg-mint-soft px-2.5 text-sm font-semibold text-brand transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="tycood-mobile-drawer"
        aria-label="Mobile navigation"
        onCancel={(e) => {
          e.preventDefault();
          closeMenu();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMenu();
        }}
        className={cn(
          "fixed inset-0 m-0 h-dvh max-h-dvh w-full max-w-none overflow-hidden bg-transparent p-0 backdrop:transition-opacity backdrop:duration-300",
          visible
            ? "backdrop:bg-brand-dark/50 backdrop:backdrop-blur-xs backdrop:opacity-100"
            : "backdrop:bg-brand-dark/0 backdrop:opacity-0"
        )}
      >
        {/* Smooth Two-Phase Slide-In Right Drawer */}
        <div
          className={cn(
            "relative ml-auto flex h-dvh w-full max-w-sm flex-col overflow-y-auto border-l border-teal-100 bg-white text-foreground shadow-2xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
            visible ? "translate-x-0" : "translate-x-full"
          )}
        >
          {/* Subtle vertical drawer watermark */}
          <p
            aria-hidden="true"
            className="font-display pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 text-6xl font-black tracking-[0.2em] whitespace-nowrap text-brand/[0.035] select-none"
          >
            TYCOOD
          </p>

          {/* Top Utility Contact Strip */}
          <div className="border-b border-teal-100 bg-mint-soft/90 px-4 py-2.5 text-center text-[11px] font-bold tracking-wide text-slate-700">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center justify-center gap-1.5 text-brand uppercase hover:underline"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1 text-slate-700 hover:text-brand"
              >
                <PhoneCall className="h-3 w-3 text-brand" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand hover:underline"
              >
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                <span>WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Drawer Brand Header + Close Button */}
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <Link
              href="/"
              onClick={closeMenu}
              className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-secondary text-white shadow-sm">
                <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-black tracking-tight text-foreground">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] font-extrabold tracking-widest text-brand-secondary uppercase">
                  Patna, Bihar
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-teal-200 bg-mint-soft text-brand transition-all hover:bg-mint active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Aligned Thick-Bold Editorial Navigation */}
          <nav
            aria-label="Mobile"
            className="relative flex flex-1 flex-col items-center justify-center px-6 py-6"
          >
            <ul className="mx-auto w-full max-w-[260px] space-y-3.5">
              <li
                className={cn(
                  "motion-safe:transition-all motion-safe:duration-300",
                  visible ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                )}
                style={{ transitionDelay: visible ? "60ms" : "0ms" }}
              >
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="font-display flex min-h-11 items-baseline gap-3 text-2xl font-black tracking-tight text-foreground transition-colors hover:text-brand"
                >
                  <span className="w-6 text-right font-mono text-xs font-semibold text-slate-400">
                    01.
                  </span>
                  <span>HOME</span>
                </Link>
              </li>

              <li
                className={cn(
                  "motion-safe:transition-all motion-safe:duration-300",
                  visible ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                )}
                style={{ transitionDelay: visible ? "110ms" : "0ms" }}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  className="font-display flex min-h-11 w-full items-baseline gap-3 text-left text-2xl font-black tracking-tight text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <span className="w-6 text-right font-mono text-xs font-semibold text-slate-400">
                    02.
                  </span>
                  <span>SERVICES</span>
                  <ChevronDown
                    className={cn(
                      "ml-auto h-5 w-5 self-center text-brand transition-transform duration-200",
                      servicesOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {servicesOpen ? (
                  <ul className="mt-2 grid grid-cols-2 gap-2 rounded-2xl border border-teal-100 bg-mint-soft p-2.5">
                    {MOBILE_SERVICES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={closeMenu}
                            className="flex min-h-11 items-center gap-2 rounded-xl bg-white px-2.5 py-2 text-[11px] font-bold text-foreground shadow-2xs transition-colors hover:bg-mint hover:text-brand"
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                            <span>{item.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>

              <li
                className={cn(
                  "motion-safe:transition-all motion-safe:duration-300",
                  visible ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                )}
                style={{ transitionDelay: visible ? "160ms" : "0ms" }}
              >
                <Link
                  href="/partner"
                  onClick={closeMenu}
                  className="font-display flex min-h-11 items-baseline gap-3 text-2xl font-black tracking-tight text-foreground transition-colors hover:text-brand"
                >
                  <span className="w-6 text-right font-mono text-xs font-semibold text-slate-400">
                    03.
                  </span>
                  <span>PARTNER</span>
                </Link>
              </li>

              <li
                className={cn(
                  "motion-safe:transition-all motion-safe:duration-300",
                  visible ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                )}
                style={{ transitionDelay: visible ? "210ms" : "0ms" }}
              >
                <Link
                  href="/about"
                  onClick={closeMenu}
                  className="font-display flex min-h-11 items-baseline gap-3 text-2xl font-black tracking-tight text-foreground transition-colors hover:text-brand"
                >
                  <span className="w-6 text-right font-mono text-xs font-semibold text-slate-400">
                    04.
                  </span>
                  <span>ABOUT</span>
                </Link>
              </li>

              <li
                className={cn(
                  "motion-safe:transition-all motion-safe:duration-300",
                  visible ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                )}
                style={{ transitionDelay: visible ? "260ms" : "0ms" }}
              >
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="font-display flex min-h-11 items-baseline gap-3 text-2xl font-black tracking-tight text-foreground transition-colors hover:text-brand"
                >
                  <span className="w-6 text-right font-mono text-xs font-semibold text-slate-400">
                    05.
                  </span>
                  <span>CONTACT</span>
                </Link>
              </li>
            </ul>

            {/* Bottom Action Pill CTA */}
            <div className="mt-8 flex flex-col items-center gap-3.5">
              <Link
                href="/#lead-callback"
                onClick={closeMenu}
                className="font-display inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-brand to-brand-secondary px-8 text-xs font-extrabold tracking-wider text-white uppercase shadow-lg shadow-brand/25 transition-opacity hover:opacity-95"
              >
                <span>Get Callback</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="flex items-center gap-3 text-xs font-bold text-brand">
                <a
                  href={siteConfig.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-brand-secondary"
                >
                  Google Play
                </a>
                <span className="text-slate-300">&bull;</span>
                <a
                  href={siteConfig.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-brand-secondary"
                >
                  App Store
                </a>
              </div>
            </div>
          </nav>

          {/* Bottom Contact Info + Floating WhatsApp Action */}
          <div className="relative border-t border-teal-50 bg-mint-soft/50 px-6 py-5 text-center text-xs text-slate-600">
            <p className="font-medium">{siteConfig.email}</p>
            <p className="mt-1 font-bold text-foreground">{siteConfig.phone}</p>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Tycood on WhatsApp"
              onClick={closeMenu}
              className="absolute right-5 bottom-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/35 transition-transform hover:scale-105"
            >
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
