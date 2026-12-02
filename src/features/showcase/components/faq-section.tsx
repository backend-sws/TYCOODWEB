import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { buildFaqSchema } from "@/lib/seo/schema";
import type { FaqItem } from "@/types";

export interface FaqSectionProps {
  items: FaqItem[];
  heading?: string;
}

/**
 * Native HTML <details>/<summary> FAQ accordion paired with FAQPage JSON-LD.
 */
export function FaqSection({
  items,
  heading = "Frequently Asked Questions",
}: FaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="py-12 sm:py-16">
      <JsonLd data={buildFaqSchema(items)} />
      <h2
        id="faq-heading"
        className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
      >
        {heading}
      </h2>
      <div className="mt-6 divide-y divide-teal-100 rounded-2xl border border-teal-100 bg-white">
        {items.map((item) => (
          <details key={item.question} name="tycood-faq" className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
              <span>{item.question}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-brand transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
