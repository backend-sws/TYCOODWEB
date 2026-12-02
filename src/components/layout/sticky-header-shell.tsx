"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface StickyHeaderShellProps {
  children: ReactNode;
}

/**
 * Scroll-reactive sticky header wrapper.
 * Shrinks slightly into a compact floating dock on scroll down,
 * and smoothly expands back on scroll up or near the top of the page.
 */
export function StickyHeaderShell({ children }: StickyHeaderShellProps) {
  const [compact, setCompact] = useState(false);
  const lastYRef = useRef(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const updateOnScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastYRef.current;

      if (currentY <= 24) {
        setCompact(false);
      } else if (delta > 6 && currentY > 48) {
        setCompact(true);
      } else if (delta < -6) {
        setCompact(false);
      }

      lastYRef.current = currentY;
      tickingRef.current = false;
    };

    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      data-compact={compact ? "true" : "false"}
      className={cn(
        "group/header pointer-events-none fixed inset-x-0 top-0 z-50 motion-safe:transition-[padding] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
        compact ? "pt-2 pb-1" : "pt-3.5 pb-2"
      )}
    >
      {children}
    </header>
  );
}
