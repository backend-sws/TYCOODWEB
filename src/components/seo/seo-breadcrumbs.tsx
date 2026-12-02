import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import type { BreadcrumbItem } from "@/types";
import { cn } from "@/lib/cn";

export interface SeoBreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Accessible breadcrumb navigation paired with Schema.org BreadcrumbList JSON-LD.
 * Uses CSS-generated separators (`content: "/" / ""`) so dividers stay out of the accessibility tree.
 */
export function SeoBreadcrumbs({ items, className }: SeoBreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(items)} />
      <nav aria-label="Breadcrumbs" className={cn("breadcrumb text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-2 text-zinc-600 dark:text-zinc-400">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-2">
                <Link
                  href={item.href}
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    "rounded-sm underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                    isLast
                      ? "font-semibold text-foreground no-underline forced-colors:underline"
                      : "underline decoration-zinc-400/70 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
