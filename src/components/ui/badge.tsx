import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  tone?: "neutral" | "accent" | "dark";
}

export function Badge({
  className,
  tone = "accent",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide",
        tone === "accent" &&
          "bg-mint text-brand ring-1 ring-teal-200",
        tone === "neutral" &&
          "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
        tone === "dark" &&
          "bg-white/10 text-teal-200 ring-1 ring-white/20",
        className
      )}
      {...props}
    />
  );
}
