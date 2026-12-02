import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { SemanticArticle } from "@/components/seo/semantic-article";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy",
  description:
    "How Tycood handles contact and callback details submitted on our Patna mobility & vehicle care website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <Container className="pt-26 pb-12 sm:pt-30 sm:pb-14">
      <SeoBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy-policy" },
        ]}
        className="mb-8"
      />
      <Section className="pt-0">
        <SemanticArticle
          title="Privacy Policy"
          subtitle="How Tycood protects information submitted via callback and partner inquiry forms."
          author={siteConfig.name}
          publishedAt="2026-12-02"
          publishedLabel="Last updated: December 2, 2026"
        >
          <section aria-labelledby="info-collect">
            <h2 id="info-collect" className="text-xl font-bold text-foreground">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a callback or partner inquiry on {siteConfig.name}, we collect
              the name, phone/WhatsApp number, city/locality, and service requirement you
              voluntarily provide.
            </p>
          </section>

          <section aria-labelledby="info-use">
            <h2 id="info-use" className="text-xl font-bold text-foreground">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Your details are used solely to respond to your inquiry, connect you with
              Tycood services in Patna, Bihar, or assist with partner onboarding. We do not
              sell your personal contact data to third parties.
            </p>
          </section>

          <section aria-labelledby="info-contact">
            <h2 id="info-contact" className="text-xl font-bold text-foreground">
              3. Contact &amp; Deletion Requests
            </h2>
            <p className="mt-2">
              To update or delete your inquiry details, write to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-brand underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </SemanticArticle>
      </Section>
    </Container>
  );
}
