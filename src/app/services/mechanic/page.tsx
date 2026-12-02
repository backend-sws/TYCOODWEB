import type { Metadata } from "next";
import { ServiceLandingView } from "@/features/services/components/service-landing-view";
import { TYCOOD_SERVICES } from "@/features/services/data/services.data";
import { constructMetadata } from "@/lib/seo/metadata";

const service = TYCOOD_SERVICES.mechanic;

export const metadata: Metadata = constructMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/mechanic",
  keywords: service.keywords,
});

export default function MechanicPage() {
  return <ServiceLandingView service={service} />;
}
