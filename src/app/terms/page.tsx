import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { SemanticArticle } from "@/components/seo/semantic-article";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Terms of Service",
  description:
    "Terms of using the Tycood informational website and callback inquiry services in Patna, Bihar.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container className="pt-26 pb-12 sm:pt-30 sm:pb-14">
      <SeoBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Terms of Service", href: "/terms" },
        ]}
        className="mb-8"
      />
      <Section className="pt-0">
        <SemanticArticle
          title="Terms of Service"
          subtitle="Terms governing inquiries and informational use of the Tycood landing platform."
          author={siteConfig.name}
          publishedAt="2026-12-02"
          publishedLabel="Last updated: December 2, 2026"
        >
          <section aria-labelledby="scope-terms">
            <h2 id="scope-terms" className="text-xl font-bold text-foreground">
              1. Website Scope
            </h2>
            <p className="mt-2">
              This website provides service overview, app download links, and callback
              inquiry forms for {siteConfig.name} in {siteConfig.city}, {siteConfig.state}.
              Live bookings and transactions are governed by the in-app terms inside the
              Tycood mobile application.
            </p>
          </section>

          <section aria-labelledby="accuracy-terms">
            <h2 id="accuracy-terms" className="text-xl font-bold text-foreground">
              2. Callback Inquiries
            </h2>
            <p className="mt-2">
              Submitting a callback or partner form does not create a binding booking
              guarantee; availability, pricing, and coverage depend on live service slots
              in your Patna locality.
            </p>
          </section>
        </SemanticArticle>
      </Section>
    </Container>
  );
}
