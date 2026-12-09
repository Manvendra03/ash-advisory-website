import { ArrowLink } from "@/components/ui/ArrowLink";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { ROUTES } from "@/constants/routes";
import { SERVICE_DETAIL } from "@/constants/pages";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="relative rounded-badge-lg px-4 py-5 md:px-5 md:py-6">
      <IconBadge icon={service.icon} size="sm" className="mb-4" />
      <h3 className="mb-2 text-regular">{service.name}</h3>
      <p className="grow text-small leading-copy">{service.summary}</p>
      <ArrowLink
        href={ROUTES.serviceDetail(service.slug)}
        label={SERVICE_DETAIL.learnMoreLabel}
        context={service.name}
        className="mt-3.5 self-start text-small after:absolute after:inset-0 after:rounded-badge-lg"
      />
    </Card>
  );
}
