import { ArrowLink } from "@/components/ui/ArrowLink";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { TickList } from "@/components/ui/TickList";
import { SERVICE_DETAIL } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import type { Service } from "@/types";

/** How many items a card lists before linking to the detail page for the rest. */
const PREVIEW_COUNT = 4;

export function ServiceCardDetailed({ service }: { service: Service }) {
  const { learnMoreLabel, moreItemsSuffix } = SERVICE_DETAIL;
  const hiddenCount = service.items.length - PREVIEW_COUNT;

  return (
    <Card id={service.slug} className="relative scroll-mt-40 md:scroll-mt-32">
      <IconBadge icon={service.icon} className="mb-6" />
      <h2 className="mb-2.5 text-title-lg">{service.name}</h2>
      <p className="mb-4.5 text-copy">{service.summary}</p>
      <TickList
        items={service.items.slice(0, PREVIEW_COUNT).map((item) => item.title)}
        className="grow"
      />
      <ArrowLink
        href={ROUTES.serviceDetail(service.slug)}
        label={hiddenCount > 0 ? `+${hiddenCount} ${moreItemsSuffix}` : learnMoreLabel}
        context={service.name}
        className="mt-5.5 self-start after:absolute after:inset-0 after:rounded-card"
      />
    </Card>
  );
}
