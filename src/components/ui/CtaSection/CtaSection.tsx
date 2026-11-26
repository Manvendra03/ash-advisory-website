import { Container } from "@/components/ui/Container";
import { CtaCard } from "@/components/ui/CtaCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";
import type { CtaContent } from "@/types";

interface CtaSectionProps extends CtaContent {
  /** Disable when the preceding section already provides the spacing. */
  hasTopSpacing?: boolean;
}

export function CtaSection({ hasTopSpacing = true, ...content }: CtaSectionProps) {
  return (
    <div className={cn("pb-section-sm md:pb-section", hasTopSpacing && "pt-section")}>
      <Container>
        <FadeIn>
          <CtaCard {...content} />
        </FadeIn>
      </Container>
    </div>
  );
}
