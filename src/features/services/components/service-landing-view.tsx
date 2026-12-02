import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SeoBreadcrumbs } from "@/components/seo/seo-breadcrumbs";
import { AppDownloadActions } from "@/components/seo/app-download-actions";
import { JsonLd } from "@/components/seo/json-ld";
import { PatnaMarquee } from "@/features/marketing/components/patna-marquee";
import { FaqSection } from "@/features/showcase/components/faq-section";
import { LeadCaptureForm } from "@/features/leads/components/lead-capture-form";
import {
  SERVICE_LIST,
  type ServiceDefinition,
} from "@/features/services/data/services.data";
import { buildServiceSchema } from "@/lib/seo/schema";

export interface ServiceLandingViewProps {
  service: ServiceDefinition;
}

export function ServiceLandingView({ service }: ServiceLandingViewProps) {
  const path = `/services/${service.slug}`;
  const otherServices = SERVICE_LIST.filter((s) => s.slug !== service.slug);

  const serviceSchema = buildServiceSchema({
    name: service.name,
    description: service.metaDescription,
    path,
    serviceType: service.shortName,
  });

  return (
    <>
      <JsonLd data={serviceSchema} />

      <div className="relative overflow-hidden bg-linear-to-b from-mint-soft via-white to-white">
        <div className="bg-grid-teal pointer-events-none absolute inset-0 opacity-40" />
        <p
          aria-hidden="true"
          className="font-display pointer-events-none absolute top-24 right-4 text-5xl font-black tracking-[0.18em] whitespace-nowrap text-brand/[0.04] select-none sm:text-7xl lg:text-8xl"
        >
          TYCOOD
        </p>
        <Container className="relative pt-26 pb-14 sm:pt-30 sm:pb-20">
          <SeoBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: service.shortName, href: path },
            ]}
            className="mb-8"
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge tone="accent">{service.badge}</Badge>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {service.heroHeadline}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                {service.heroSubheadline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-brand">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Serving Patna:</span>
                {service.patnaAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-teal-200 bg-white px-2.5 py-1 text-brand shadow-2xs"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <AppDownloadActions className="mt-8" />
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-teal-200/70 bg-linear-to-br from-brand-dark via-brand to-brand-secondary p-6 shadow-xl shadow-brand/20">
                <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50" />
                <div className="relative flex items-center justify-between gap-2 pb-4 text-xs font-bold text-teal-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
                    Patna Active
                  </span>
                  <span className="text-teal-200">{service.shortName}</span>
                </div>

                <div className="animate-tycood-float relative flex h-64 items-center justify-center rounded-2xl bg-white/95 p-5 shadow-inner">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    width={service.image.width}
                    height={service.image.height}
                    priority
                    className="h-full w-auto rounded-xl object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <PatnaMarquee />

      <Container>
        <Section headingId="pain-points-heading">
          <h2
            id="pain-points-heading"
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            Why Patna Chooses Tycood for {service.shortName}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {service.painPoints.map((item, idx) => (
              <ScrollReveal key={item.problem} variant="fade-up" delayMs={idx * 80}>
                <Card className="h-full bg-mint-soft/70">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Common Problem
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-slate-700">
                    {item.problem}
                  </p>
                  <div className="mt-4 border-t border-teal-100 pt-4">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Tycood Fix
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-foreground">
                      {item.solution}
                    </p>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Section>

        <Section headingId="offerings-heading" className="border-t border-teal-100">
          <h2
            id="offerings-heading"
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            {service.shortName} Options in Patna
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {service.offerings.map((offering, idx) => (
              <ScrollReveal key={offering.title} variant="fade-up" delayMs={idx * 75}>
                <Card className="h-full">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-secondary"
                      aria-hidden="true"
                    />
                    <div>
                      <CardTitle>{offering.title}</CardTitle>
                      <CardDescription>{offering.description}</CardDescription>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Section>

        <Section headingId="steps-heading" className="border-t border-teal-100">
          <h2
            id="steps-heading"
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            How It Works in 3 Steps
          </h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {service.steps.map((step, index) => (
              <li key={step.title}>
                <Card className="h-full bg-mint-soft/50">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-linear-to-br from-brand to-brand-secondary text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <CardTitle className="mt-4">{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </Card>
              </li>
            ))}
          </ol>
        </Section>

        <FaqSection items={service.faqs} />

        <Section
          id="lead-callback"
          headingId="lead-form-heading"
          className="border-t border-teal-100"
        >
          <div className="mx-auto max-w-3xl">
            <LeadCaptureForm
              defaultService={service.slug}
              sourcePage={path}
              heading={`Request ${service.shortName} Callback in Patna`}
              subheading="Share your mobile number and Patna locality. Our team will assist you quickly on call or WhatsApp."
            />
          </div>
        </Section>

        <Section headingId="other-services-heading" className="border-t border-teal-100">
          <h2
            id="other-services-heading"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Explore Other Tycood Services in Patna
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-teal-100 bg-mint-soft p-5 transition-colors hover:border-brand-secondary hover:bg-mint"
              >
                <div>
                  <p className="font-semibold text-foreground">{other.shortName}</p>
                  <p className="mt-1 text-xs text-slate-600">Patna, Bihar</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-brand transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </Section>
      </Container>
    </>
  );
}
