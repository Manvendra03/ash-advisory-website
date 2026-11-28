import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { HOME_SECTIONS } from "@/constants/home";
import { SERVICES } from "@/constants/services";

export function ServicesOverview() {
  return (
    <Section>
      <Container>
        <FadeIn>
          <SectionHeading {...HOME_SECTIONS.services} className="mb-14" />
        </FadeIn>
        <CardGrid className="grid-cols-2 gap-4 lg:grid-cols-5">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.slug} delay={index % 3}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </CardGrid>
      </Container>
    </Section>
  );
}
