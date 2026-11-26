import { ArrowLink } from "@/components/ui/ArrowLink";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { ROUTES } from "@/constants/routes";
import { SERVICE_DETAIL } from "@/constants/pages";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card>
      <IconBadge icon={service.icon} className="mb-6" />
      <h3 className="mb-2.5 text-title-lg">{service.name}</h3>
      <p className="grow text-copy">{service.summary}</p>
      <ArrowLink
        href={ROUTES.serviceDetail(service.slug)}
        label={SERVICE_DETAIL.learnMoreLabel}
        context={service.name}
        className="mt-5.5 self-start"
      />
    </Card>
  );
}
