import { Card } from "@/components/ui/Card";
import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { PILLARS } from "@/constants/about";

export function PillarsSection() {
  return (
    <Section background="soft">
      <Container>
        <CardGrid>
          {PILLARS.map((pillar, index) => (
            <FadeIn key={pillar.title} delay={index % 3}>
              <Card>
                <IconBadge icon={pillar.icon} className="mb-6" />
                <h2 className="mb-2.5 text-title-lg">{pillar.title}</h2>
                <p className="text-copy">{pillar.description}</p>
              </Card>
            </FadeIn>
          ))}
        </CardGrid>
      </Container>
    </Section>
  );
}
