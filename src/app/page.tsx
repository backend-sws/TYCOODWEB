import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  MapPin,
  ParkingSquare,
  Truck,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { AppDownloadActions } from "@/components/seo/app-download-actions";
import { FaqSection } from "@/features/showcase/components/faq-section";
import { LeadCaptureForm } from "@/features/leads/components/lead-capture-form";
import { SERVICE_LIST } from "@/features/services/data/services.data";
import {
  HOME_FAQS,
  HOME_HOW_IT_WORKS,
  HOME_TRUST_HIGHLIGHTS,
} from "@/features/marketing/data/home.data";
import { constructMetadata } from "@/lib/seo/metadata";
import type { ServiceSlug } from "@/types";

export const metadata: Metadata = constructMetadata({
  title: "Cab Booking, Parking, Logistics & Mechanic App in Patna, Bihar",
  description:
    "Tycood is Patna, Bihar's 4-in-1 mobility & vehicle care app for reliable cab booking, verified parking, intra-city logistics, and doorstep mechanic services. Download the app or request a callback.",
  path: "/",
  keywords: [
    "Tycood Patna",
    "cab booking Patna",
    "parking services Patna Bihar",
    "logistics mini truck Patna",
    "car mechanic Patna",
  ],
});

const SERVICE_ICONS: Record<ServiceSlug, typeof Car> = {
  "cab-booking": Car,
  parking: ParkingSquare,
  logistics: Truck,
  mechanic: Wrench,
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <div className="bg-linear-to-b from-mint-soft via-white to-white">
        <Container className="pt-10 pb-14 sm:pt-16 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge tone="accent">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Now Launching in Patna, Bihar
              </Badge>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                One App in Patna for Cabs, Parking, Logistics &amp; Mechanic Care.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Skip juggling multiple apps. Book verified city &amp; airport cabs, find safe
                hourly or monthly parking, ship goods across town, and get doorstep mechanic
                help across Patna, Bihar.
              </p>

              <AppDownloadActions className="mt-7" />

              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
                <Link
                  href="#lead-callback"
                  className="inline-flex items-center gap-1.5 text-brand underline underline-offset-4 hover:text-brand-secondary"
                >
                  Request Instant Callback
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span>&bull;</span>
                <Link
                  href="#services-grid"
                  className="hover:text-brand"
                >
                  Explore All 4 Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-teal-200/80 bg-brand-dark p-3 shadow-lg">
                <Image
                  src="/images/tycood-hero-mobility.jpg"
                  alt="Tycood white sedan driving along a teal connected city route in Patna"
                  width={1024}
                  height={1010}
                  priority
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* 2. Trust Highlights Strip */}
      <div className="border-y border-teal-100 bg-mint-soft/70">
        <Container className="py-8">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_TRUST_HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-foreground">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-600">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Container>
        {/* 3. 4 Core Services Bento Grid */}
        <Section id="services-grid" headingId="services-heading">
          <div className="max-w-2xl">
            <Badge tone="accent">4 Core Services</Badge>
            <h2
              id="services-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-foreground"
            >
              Everything Your Journey &amp; Vehicle Need in Patna
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Explore dedicated services across Boring Road, Bailey Road, Kankarbagh,
              Patna Junction, and Patna Airport.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SERVICE_LIST.map((service) => {
              const Icon = SERVICE_ICONS[service.slug];
              return (
                <Card key={service.slug} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-brand">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex h-16 w-24 items-center justify-center overflow-hidden rounded-xl bg-mint-soft p-1.5">
                        <Image
                          src={service.image.src}
                          alt={service.image.alt}
                          width={service.image.width}
                          height={service.image.height}
                          className="h-full w-auto object-contain"
                        />
                      </div>
                    </div>
                    <CardTitle className="mt-4 text-xl">{service.name}</CardTitle>
                    <CardDescription>{service.metaDescription}</CardDescription>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-teal-50 pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-secondary"
                    >
                      Explore {service.shortName}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="#lead-callback"
                      className="text-xs font-semibold text-slate-600 hover:text-brand"
                    >
                      Get Callback
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </Section>

        {/* 4. How Tycood Works */}
        <Section headingId="how-it-works-heading" className="border-t border-teal-100">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            How Tycood Works
          </h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {HOME_HOW_IT_WORKS.map((item) => (
              <li key={item.step}>
                <Card className="h-full bg-mint-soft/50">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <CardTitle className="mt-4">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </Card>
              </li>
            ))}
          </ol>
        </Section>

        {/* 5. App Showcase & Visual Preview */}
        <Section headingId="app-showcase-heading" className="border-t border-teal-100">
          <div className="grid items-center gap-10 rounded-3xl border border-teal-100 bg-mint-soft p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge tone="accent">Tycood Mobile App</Badge>
              <h2
                id="app-showcase-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Download Tycood on Android &amp; iOS — Built for Patna Commuters
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Whether you need a daily cab, secure parking near busy Patna markets,
                goods transport, or emergency roadside repair &amp; car wash, everything is
                one tap away.
              </p>
              <AppDownloadActions className="mt-6" />
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="flex items-center justify-center rounded-2xl border border-teal-100 bg-white p-4">
                <Image
                  src="/images/tycood-parking-map.png"
                  alt="Tycood smart map pin for finding parking and pickups in Patna"
                  width={153}
                  height={139}
                  className="h-28 w-auto object-contain"
                />
              </div>
              <div className="flex items-center justify-center rounded-2xl border border-teal-100 bg-white p-4">
                <Image
                  src="/images/tycood-car-wash-mechanic.jpg"
                  alt="Tycood verified mechanic and foam car wash care"
                  width={297}
                  height={305}
                  className="h-28 w-auto rounded-lg object-contain"
                />
              </div>
            </div>
          </div>
        </Section>

        {/* 6. Partner CTA Banner */}
        <Section className="py-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <Badge tone="dark">Partner With Tycood in Patna</Badge>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Own a Cab, Parking Space, Tempo, or Garage?
              </h2>
              <p className="mt-2 text-sm leading-6 text-teal-100 sm:text-base">
                Join Tycood&apos;s launch partner network in Patna, Bihar and grow your
                daily bookings with zero complicated setup.
              </p>
            </div>
            <LinkButton href="/partner" variant="light" size="lg" className="shrink-0">
              Become a Partner
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </Section>

        {/* 7. FAQ Section */}
        <FaqSection items={HOME_FAQS} heading="Patna Launch & Service FAQs" />

        {/* 8. Lead Capture Form */}
        <Section
          id="lead-callback"
          headingId="lead-form-heading"
          className="border-t border-teal-100"
        >
          <div className="mx-auto max-w-3xl">
            <LeadCaptureForm sourcePage="/" />
          </div>
        </Section>
      </Container>
    </>
  );
}
