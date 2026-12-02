import { MapPin, Quote, ShieldCheck, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  PATNA_IMPACT_METRICS,
  PATNA_TESTIMONIALS,
} from "@/features/marketing/data/home.data";

const METRIC_ICONS = [Users, ShieldCheck, MapPin, Star];

export function ImpactAndReviews() {
  return (
    <>
      {/* 1. Patna Network Numbers / Scale Band */}
      <section
        aria-labelledby="impact-numbers-heading"
        className="relative overflow-hidden border-y border-teal-100 bg-linear-to-r from-[#073A39] via-brand to-brand-secondary py-14 text-white sm:py-16"
      >
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <p
          aria-hidden="true"
          className="font-display pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 text-5xl font-black tracking-[0.2em] whitespace-nowrap text-white/[0.06] select-none sm:text-8xl"
        >
          PATNA NETWORK
        </p>

        <Container className="relative">
          <div className="max-w-2xl">
            <Badge tone="dark">Growing Across Patna, Bihar</Badge>
            <h2
              id="impact-numbers-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Trusted by Patna Riders, Businesses &amp; Partners
            </h2>
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
            {PATNA_IMPACT_METRICS.map((metric, idx) => {
              const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
              return (
                <ScrollReveal key={metric.label} variant="zoom-in" delayMs={idx * 90}>
                  <div className="h-full rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:p-6">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-teal-100 sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <dd className="font-display mt-3 text-2xl font-black tracking-tight text-white sm:mt-4 sm:text-4xl">
                      {metric.value}
                    </dd>
                    <dt className="mt-1 text-xs font-bold text-teal-100 sm:text-sm">
                      {metric.label}
                    </dt>
                    <p className="mt-1 text-[11px] leading-4 text-teal-100/80 sm:text-xs">
                      {metric.detail}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </dl>
        </Container>
      </section>

      {/* 2. Patna Customer & Business Testimonials */}
      <Container>
        <Section
          id="testimonials"
          headingId="testimonials-heading"
          className="relative overflow-hidden"
        >
          <p
            aria-hidden="true"
            className="font-display pointer-events-none absolute top-4 right-0 text-5xl font-black tracking-[0.16em] text-brand/[0.04] select-none sm:text-7xl lg:text-8xl"
          >
            REVIEWS
          </p>

          <div className="relative max-w-2xl">
            <Badge tone="accent">Patna Community Stories</Badge>
            <h2
              id="testimonials-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              What Patna Commuters &amp; Owners Say
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Real feedback across Cab Booking, Smart Parking, Logistics, and Mechanic
              services.
            </p>
          </div>

          <div className="relative mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
            {PATNA_TESTIMONIALS.map((review, idx) => (
              <ScrollReveal key={review.id} variant="fade-up" delayMs={idx * 90}>
                <Card className="flex h-full flex-col justify-between border-teal-100 bg-mint-soft/45 p-4 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-white px-3 py-1 text-[11px] font-bold text-brand">
                      {review.service}
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <Quote
                    className="mt-4 h-6 w-6 text-brand-secondary/50"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-2 text-sm leading-6 font-medium text-slate-700 sm:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-teal-100 pt-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                      {review.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground">{review.name}</p>
                      <p className="text-xs text-slate-600">{review.role}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {review.locality}
                  </span>
                </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Section>
      </Container>
    </>
  );
}
