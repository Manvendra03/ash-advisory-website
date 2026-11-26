import { ServiceCardDetailed } from "@/components/sections/services/ServiceCardDetailed";
import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageBanner } from "@/components/ui/PageBanner";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BREADCRUMB_LABELS, SERVICES_PAGE } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { SERVICES } from "@/constants/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ ...PAGE_SEO.services, path: ROUTES.SERVICES });

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        {...SERVICES_PAGE.banner}
        breadcrumbs={[
          { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
          { label: BREADCRUMB_LABELS.services },
        ]}
      />
      <Section>
        <Container>
          <FadeIn>
            <SectionHeading {...SERVICES_PAGE.list} className="mb-14" />
          </FadeIn>
          <CardGrid columns="two">
            {SERVICES.map((service, index) => (
              <FadeIn key={service.slug} delay={index % 2}>
                <ServiceCardDetailed service={service} />
              </FadeIn>
            ))}
          </CardGrid>
        </Container>
      </Section>
      <CtaSection {...SERVICES_PAGE.cta} hasTopSpacing={false} />
    </>
  );
}
