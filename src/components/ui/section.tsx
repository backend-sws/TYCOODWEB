import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  headingId?: string;
}

export function Section({
  className,
  headingId,
  ...props
}: SectionProps) {
  return (
    <section
      aria-labelledby={headingId}
      className={cn("py-12 sm:py-16", className)}
      {...props}
    />
  );
}
