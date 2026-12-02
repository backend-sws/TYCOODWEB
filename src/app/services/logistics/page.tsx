import type { Metadata } from "next";
import { ServiceLandingView } from "@/features/services/components/service-landing-view";
import { TYCOOD_SERVICES } from "@/features/services/data/services.data";
import { constructMetadata } from "@/lib/seo/metadata";

const service = TYCOOD_SERVICES.logistics;

export const metadata: Metadata = constructMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/services/logistics",
  keywords: service.keywords,
});

export default function LogisticsPage() {
  return <ServiceLandingView service={service} />;
}
