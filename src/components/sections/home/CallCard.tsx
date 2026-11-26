import { CtaCard } from "@/components/ui/CtaCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { CONTACT_INFO } from "@/constants/contact";
import { CALL_CARD } from "@/constants/home";

export function CallCard() {
  return (
    <FadeIn>
      <CtaCard
        {...CALL_CARD}
        title={CONTACT_INFO.phoneDisplay}
        titleHref={CONTACT_INFO.phoneHref}
      />
    </FadeIn>
  );
}
