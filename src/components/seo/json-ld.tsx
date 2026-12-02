import { serializeJsonLd, type JsonLdNode } from "@/lib/seo/schema";

export interface JsonLdProps {
  data: JsonLdNode | JsonLdNode[];
}

/**
 * Renders Schema.org JSON-LD using a native <script> tag for immediate crawler visibility.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
