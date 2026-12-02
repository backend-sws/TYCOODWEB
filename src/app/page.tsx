import type { Metadata } from "next";
import { ArrowRight, Layers, SearchCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { ArchitectureGrid } from "@/features/showcase/components/architecture-grid";
import { FaqSection } from "@/features/showcase/components/faq-section";
import {
  getArchitecturePillars,
  getStarterFaqs,
} from "@/features/showcase/services/showcase.service";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Enterprise Next.js Architecture & SEO Starter",
  description:
    "Production-ready Next.js 16 App Router setup with feature modules, reusable SEO components, Schema.org JSON-LD, and AI agent skills.",
  path: "/",
  keywords: [
    "Next.js enterprise architecture",
    "Next.js SEO components",
    "JSON-LD Schema.org",
    "App Router starter",
  ],
});

export default function HomePage() {
  const pillars = getArchitecturePillars();
  const faqs = getStarterFaqs();

  return (
    <Container>
      <Section className="pt-14 sm:pt-20">
        <Badge tone="accent">Next.js 16 App Router • Enterprise + SEO Ready</Badge>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Enterprise folder architecture built for speed, accessibility, and search.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg">
          Modular domain boundaries under <code>src/features/</code>, reusable semantic UI and
          JSON-LD SEO primitives, plus dedicated workspace skills for frontend, SEO, architecture,
          and token efficiency.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/architecture" size="lg">
            Explore Architecture
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
          <LinkButton href="/sitemap.xml" variant="secondary" size="lg">
            Inspect Sitemap
          </LinkButton>
        </div>
      </Section>

      <Section headingId="pillars-heading">
        <h2
          id="pillars-heading"
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          Enterprise Foundations
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Every layer has a strict single responsibility so teams can scale cleanly.
        </p>
        <div className="mt-6">
          <ArchitectureGrid pillars={pillars} />
        </div>
      </Section>

      <Section id="seo-components" headingId="seo-heading">
        <h2
          id="seo-heading"
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          Built-in SEO Components
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card>
            <SearchCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <CardTitle className="mt-4">constructMetadata()</CardTitle>
            <CardDescription>
              Centralizes canonical URLs, OpenGraph, Twitter cards, and robots indexation policies.
            </CardDescription>
          </Card>
          <Card>
            <Layers className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <CardTitle className="mt-4">&lt;JsonLd /&gt; &amp; &lt;SeoBreadcrumbs /&gt;</CardTitle>
            <CardDescription>
              XSS-safe structured data for Organization, WebSite, Article, FAQPage, and BreadcrumbList.
            </CardDescription>
          </Card>
          <Card>
            <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <CardTitle className="mt-4">Token-Saving Agent Skills</CardTitle>
            <CardDescription>
              Custom <code>.agents/skills/</code> guides keep code discovery targeted and context lean.
            </CardDescription>
          </Card>
        </div>
      </Section>

      <FaqSection items={faqs} />
    </Container>
  );
}
