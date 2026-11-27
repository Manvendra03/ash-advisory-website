import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PartnerCard } from "@/components/ui/PartnerCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_SECTIONS } from "@/constants/home";
import { PARTNERS } from "@/constants/partners";

export function PartnersSection() {
  return (
    <Section background="soft">
      <Container>
        <FadeIn>
          <SectionHeading {...HOME_SECTIONS.partners} className="mb-14" />
        </FadeIn>
        <CardGrid>
          {PARTNERS.map((person, index) => (
            <FadeIn key={person.id} delay={index % 3}>
              <PartnerCard person={person} />
            </FadeIn>
          ))}
        </CardGrid>
      </Container>
    </Section>
  );
}
