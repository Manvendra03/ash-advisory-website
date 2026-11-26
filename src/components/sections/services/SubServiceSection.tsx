import { ListChecks } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { TickList } from "@/components/ui/TickList";
import { SERVICE_DETAIL } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { cn, padNumber, subSectionId } from "@/lib/utils";
import type { SubService } from "@/types";

interface SubServiceSectionProps {
  subService: SubService;
  index: number;
}

export function SubServiceSection({ subService, index }: SubServiceSectionProps) {
  const isAlternate = index % 2 === 1;

  return (
    <Section
      id={subSectionId(index)}
      background={isAlternate ? "soft" : "white"}
      className="scroll-mt-27.5"
    >
      <Container className="grid items-start gap-15 lg:grid-cols-sub-service">
        <FadeIn>
          <div
            aria-hidden="true"
            data-number={padNumber(index + 1)}
            className="-mb-6 text-numeral leading-numeral font-bold text-primary/8 content-number md:-mb-9 md:text-numeral-lg"
          />
          <h2 className="relative mb-4.5 text-h2">{subService.title}</h2>
          {subService.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-3.5">
              {paragraph}
            </p>
          ))}
          <Button href={ROUTES.CONTACT} withArrowCircle className="mt-3.5">
            {SERVICE_DETAIL.enquireLabel}
          </Button>
        </FadeIn>
        <FadeIn delay={2}>
          <div
            className={cn(
              "rounded-card border border-line p-9",
              isAlternate ? "bg-white" : "bg-bg-soft",
            )}
          >
            <h3 className="mb-4.5 flex items-center gap-3 text-title-sm">
              <IconBadge icon={ListChecks} size="sm" />
              {SERVICE_DETAIL.deliverablesTitle}
            </h3>
            <TickList items={subService.deliverables} />
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
