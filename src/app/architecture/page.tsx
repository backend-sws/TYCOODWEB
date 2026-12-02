import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { SemanticArticle } from "@/components/seo/semantic-article";
import { JsonLd } from "@/components/seo/json-ld";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildArticleSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Architecture Guide",
  description:
    "How src/app, src/features, src/components, and .agents/skills work together for scalable Next.js applications.",
  path: "/architecture",
  type: "article",
  publishedTime: siteConfig.lastUpdated,
});

export default function ArchitecturePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Architecture", href: "/architecture" },
  ];

  const articleSchema = buildArticleSchema({
    title: "Enterprise Next.js Architecture Guide",
    description:
      "Modular directory conventions, Server Component boundaries, and technical SEO setup.",
    path: "/architecture",
    datePublished: siteConfig.lastUpdated,
    authorName: siteConfig.name,
  });

  return (
    <Container>
      <JsonLd data={articleSchema} />
      <Section className="pt-10">
        <SeoBreadcrumbs items={breadcrumbs} className="mb-8" />
        <SemanticArticle
          title="Enterprise Next.js Architecture Guide"
          subtitle="Clean layer boundaries between routing, domain features, shared primitives, and SEO infrastructure."
          author={siteConfig.name}
          publishedAt="2026-12-02"
          publishedLabel="December 2, 2026"
        >
          <section aria-labelledby="layer-boundaries">
            <h2 id="layer-boundaries" className="text-xl font-semibold text-foreground">
              1. Strict Layer Boundaries
            </h2>
            <p className="mt-2">
              Keep <code>src/app/</code> thin: route segments only compose feature views, export
              metadata, and define loading or error boundaries. Business logic and Zod contracts
              belong inside <code>src/features/&lt;domain&gt;/</code>.
            </p>
          </section>

          <section id="performance" aria-labelledby="perf-standards" className="pt-4">
            <h2 id="perf-standards" className="text-xl font-semibold text-foreground">
              2. Performance &amp; Core Web Vitals
            </h2>
            <p className="mt-2">
              Components default to React Server Components with zero client JavaScript shipped for
              static layout, navigation, and structured data. Direct module imports avoid barrel-file
              bundle bloat.
            </p>
          </section>
        </SemanticArticle>
      </Section>
    </Container>
  );
}
