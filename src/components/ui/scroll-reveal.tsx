"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RevealVariant = "fade-up" | "fade-left" | "fade-right" | "zoom-in";

export interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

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

const HIDDEN_STYLES: Record<RevealVariant, string> = {
  "fade-up": "opacity-0 translate-y-7",
  "fade-left": "opacity-0 -translate-x-7",
  "fade-right": "opacity-0 translate-x-7",
  "zoom-in": "opacity-0 scale-95",
};

/**
 * Compositor-friendly IntersectionObserver scroll reveal wrapper.
 * Immediately visible when prefers-reduced-motion is enabled.
 */
export function ScrollReveal({
  children,
  variant = "fade-up",
  delayMs = 0,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const isVisible = prefersReducedMotion || revealed;

  return (
    <div
      ref={ref}
      style={delayMs > 0 && !prefersReducedMotion ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn(
        "motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100",
        isVisible ? "opacity-100 translate-x-0 translate-y-0 scale-100" : HIDDEN_STYLES[variant],
        className
      )}
    >
      {children}
    </div>
  );
}
