import type { Metadata } from "next";
import { CheckCircle2, Handshake } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { LeadCaptureForm } from "@/features/leads/components/lead-capture-form";
import { PARTNER_TRACKS } from "@/features/marketing/data/home.data";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Partner With Tycood in Patna — Drivers, Parking Hosts, Logistics & Mechanics",
  description:
    "Attach your cab, parking plot, mini-truck, or garage with Tycood in Patna, Bihar. Earn consistent local demand with transparent payouts.",
  path: "/partner",
  keywords: [
    "attach cab in Patna",
    "Tycood partner Patna",
    "parking space rent Patna",
    "mechanic partner Patna Bihar",
  ],
});

const PARTNER_BENEFITS = [
  "Simple verification and fast local onboarding in Patna",
  "Direct leads from riders, vehicle owners, and businesses",
  "Transparent settlement and dedicated Patna partner desk",
];

export default function PartnerPage() {
  return (
    <Container className="pt-26 pb-12 sm:pt-30 sm:pb-14">
      <SeoBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Partner With Tycood", href: "/partner" },
        ]}
        className="mb-8"
      />

      <Section className="pt-0 pb-10">
        <Badge tone="accent">
          <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
          Patna Supply &amp; Fleet Onboarding
        </Badge>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Grow Your Earnings With Tycood in Patna, Bihar
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Whether you drive a cab, own vacant parking space, run a tempo or mini-truck, or
          operate a trusted car/bike workshop in Patna, partner with Tycood for steady
          local customers.
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {PARTNER_BENEFITS.map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-2.5 rounded-2xl border border-teal-100 bg-mint-soft p-4 text-sm font-medium text-foreground"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section headingId="partner-tracks-heading" className="border-t border-teal-100">
        <h2
          id="partner-tracks-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Who Can Partner With Tycood?
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {PARTNER_TRACKS.map((track) => (
            <Card key={track.title}>
              <CardTitle>{track.title}</CardTitle>
              <CardDescription>{track.description}</CardDescription>
            </Card>
          ))}
        </div>
      </Section>

      <Section headingId="lead-form-heading" className="border-t border-teal-100">
        <div className="mx-auto max-w-3xl">
          <LeadCaptureForm
            defaultService="partner"
            sourcePage="/partner"
            heading="Register Your Partner Interest (Patna)"
            subheading="Share your name, phone number, Patna area, and vehicle/garage/parking details in the notes box."
            submitLabel="Submit Partner Inquiry"
          />
        </div>
      </Section>
    </Container>
  );
}
