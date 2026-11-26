import type { ComponentProps } from "react";

import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PartnerCard } from "@/components/ui/PartnerCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HeadingContent, Person } from "@/types";

interface PeopleSectionProps {
  heading: HeadingContent;
  people: readonly Person[];
  background?: ComponentProps<typeof Section>["background"];
  avatarSize?: ComponentProps<typeof PartnerCard>["size"];
}

export function PeopleSection({ heading, people, background, avatarSize }: PeopleSectionProps) {
  return (
    <Section background={background}>
      <Container>
        <FadeIn>
          <SectionHeading {...heading} className="mb-14" />
        </FadeIn>
        <CardGrid>
          {people.map((person, index) => (
            <FadeIn key={person.id} delay={index % 3}>
              <PartnerCard person={person} size={avatarSize} />
            </FadeIn>
          ))}
        </CardGrid>
      </Container>
    </Section>
  );
}
