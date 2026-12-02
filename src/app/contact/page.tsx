import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { LeadCaptureForm } from "@/features/leads/components/lead-capture-form";
import { getWhatsAppLink, siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Contact Tycood Patna — Callback, WhatsApp & Support",
  description:
    "Reach Tycood in Patna, Bihar for cab booking, parking, logistics, mechanic inquiries, or partner onboarding via callback form or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="pt-26 pb-12 sm:pt-30 sm:pb-14">
      <SeoBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
        className="mb-8"
      />

      <Section className="pt-0 pb-10">
        <Badge tone="accent">Patna Lead &amp; Support Desk</Badge>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Get in Touch With Tycood Patna
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Have a service requirement, bulk logistics inquiry, or partnership question? Reach
          us directly via WhatsApp, phone, email, or the callback form below.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <Card>
            <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
            <CardTitle className="mt-3">Service Region</CardTitle>
            <CardDescription>
              {siteConfig.city}, {siteConfig.state} (Boring Road, Bailey Road, Kankarbagh,
              Danapur &amp; Airport Zone)
            </CardDescription>
          </Card>

          <Card>
            <PhoneCall className="h-5 w-5 text-brand" aria-hidden="true" />
            <CardTitle className="mt-3">Phone &amp; WhatsApp</CardTitle>
            <CardDescription>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-brand underline underline-offset-4"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <span className="mt-1 block">{siteConfig.phone}</span>
            </CardDescription>
          </Card>

          <Card>
            <Mail className="h-5 w-5 text-brand" aria-hidden="true" />
            <CardTitle className="mt-3">Email Desk</CardTitle>
            <CardDescription>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-brand underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </CardDescription>
          </Card>
        </div>
      </Section>

      <Section headingId="lead-form-heading" className="border-t border-teal-100">
        <div className="mx-auto max-w-3xl">
          <LeadCaptureForm sourcePage="/contact" />
        </div>
      </Section>
    </Container>
  );
}
