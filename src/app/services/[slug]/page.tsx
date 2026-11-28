import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceBanner } from "@/components/sections/services/ServiceBanner";
import { ServiceItemsSection } from "@/components/sections/services/ServiceItemsSection";
import { CtaSection } from "@/components/ui/CtaSection";
import { SERVICE_DETAIL } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { getServiceBySlug, SERVICES } from "@/constants/services";
import { buildMetadata } from "@/lib/seo";

/** Unknown slugs return a 404 instead of being rendered on demand. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.name,
    description: service.summary,
    path: ROUTES.serviceDetail(slug),
  });
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <ServiceBanner service={service} />
      <ServiceItemsSection service={service} />
      <CtaSection {...SERVICE_DETAIL.cta} />
    </>
  );
}
