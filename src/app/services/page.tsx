import { ServiceCardDetailed } from "@/components/sections/services/ServiceCardDetailed";
import { ServicesBanner } from "@/components/sections/services/ServicesBanner";
import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { SERVICES_PAGE } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { SERVICES } from "@/constants/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ ...PAGE_SEO.services, path: ROUTES.SERVICES });

export default function ServicesPage() {
  return (
    <>
      <ServicesBanner services={SERVICES} />
      <Section className="md:py-18">
        <Container>
          <CardGrid>
            {SERVICES.map((service, index) => (
              <FadeIn
                key={service.slug}
                delay={index % 3}
                // A single card left on the last row sits in the middle column.
                className={SERVICES.length % 3 === 1 ? "lg:last:col-start-2" : undefined}
              >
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
