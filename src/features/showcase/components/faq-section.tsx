import { JsonLd } from "@/components/seo/json-ld";
import { buildFaqSchema } from "@/lib/seo/schema";
import type { FaqItem } from "@/types";

export interface FaqSectionProps {
  items: FaqItem[];
}

/**
 * Native HTML <details>/<summary> FAQ accordion paired with FAQPage JSON-LD.
 */
export function FaqSection({ items }: FaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="py-12 sm:py-16">
      <JsonLd data={buildFaqSchema(items)} />
      <h2
        id="faq-heading"
        className="text-2xl font-bold tracking-tight text-foreground"
      >
        Frequently Asked Questions
      </h2>
      <div className="mt-6 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {items.map((item) => (
          <details key={item.question} name="starter-faq" className="group p-5">
            <summary className="cursor-pointer font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
