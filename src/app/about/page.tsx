import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "About Tycood — Urban Mobility & Vehicle Care in Patna, Bihar",
  description:
    "Learn about Tycood's mission to unify cab booking, smart parking, intra-city logistics, and trusted mechanic services in Patna, Bihar.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Container className="pt-26 pb-12 sm:pt-30 sm:pb-14">
      <SeoBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "About Tycood", href: "/about" },
        ]}
        className="mb-8"
      />

      <Section className="pt-0">
        <Badge tone="accent">About Tycood</Badge>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Simplifying Every Mile &amp; Vehicle Need in Patna, Bihar
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Commuters and vehicle owners in Patna often rely on disconnected contacts for rides,
          parking, cargo tempos, and roadside repairs. Tycood brings all four pillars into
          one clean, dependable mobile app backed by verified local partners.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card className="bg-mint-soft/70">
            <ShieldCheck className="h-6 w-6 text-brand" aria-hidden="true" />
            <CardTitle className="mt-4">Verified Local Network</CardTitle>
            <CardDescription>
              Every cab driver, parking host, logistics carrier, and mechanic partner is
              checked before onboarding in Patna.
            </CardDescription>
          </Card>
          <Card className="bg-mint-soft/70">
            <ShieldCheck className="h-6 w-6 text-brand" aria-hidden="true" />
            <CardTitle className="mt-4">Upfront Transparency</CardTitle>
            <CardDescription>
              Clear fare and service estimates without hidden surprises on busy city routes.
            </CardDescription>
          </Card>
          <Card className="bg-mint-soft/70">
            <ShieldCheck className="h-6 w-6 text-brand" aria-hidden="true" />
            <CardTitle className="mt-4">Built for Bihar Cities</CardTitle>
            <CardDescription>
              Starting in Patna with deep neighborhood coverage across Boring Road, Bailey
              Road, Kankarbagh, Danapur, and Patna Junction.
            </CardDescription>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <LinkButton href="/contact" size="lg">
            Contact Patna Team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
          <Link
            href="/services/cab-booking"
            className="inline-flex min-h-12 items-center rounded-xl border border-teal-200 px-5 text-sm font-semibold text-foreground hover:bg-mint-soft"
          >
            Explore Services
          </Link>
        </div>
      </Section>
    </Container>
  );
}
