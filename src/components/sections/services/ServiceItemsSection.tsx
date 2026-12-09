import { Card } from "@/components/ui/Card";
import { CardGrid } from "@/components/ui/CardGrid";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SERVICE_DETAIL } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { toAnchorId } from "@/lib/format";
import type { Service } from "@/types";

export function ServiceItemsSection({ service }: { service: Service }) {
  return (
    <Section>
      <Container>
        <FadeIn>
          <SectionHeading {...SERVICE_DETAIL.list} className="mb-14" />
        </FadeIn>
        <CardGrid>
          {service.items.map((item, index) => (
            <FadeIn key={item.title} delay={index % 3}>
              <Card id={toAnchorId(item.title)} className="relative scroll-mt-40 md:scroll-mt-32">
                <IconBadge icon={service.icon} size="sm" className="mb-5" />
                <h3 className="mb-2.5 text-title">{item.title}</h3>
                <p className="grow text-copy">{item.description}</p>
                <ArrowLink
                  href={ROUTES.CONTACT}
                  label={SERVICE_DETAIL.enquireLabel}
                  context={item.title}
                  className="mt-5.5 self-start after:absolute after:inset-0 after:rounded-card"
                />
              </Card>
            </FadeIn>
          ))}
        </CardGrid>
      </Container>
    </Section>
  );
}
