import { ArrowLink } from "@/components/ui/ArrowLink";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { TickList } from "@/components/ui/TickList";
import { SERVICE_DETAIL } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import type { Service } from "@/types";

export function ServiceCardDetailed({ service }: { service: Service }) {
  return (
    <Card>
      <IconBadge icon={service.icon} className="mb-6" />
      <p className="mb-1 text-caption font-semibold tracking-label text-primary">
        {service.category}
      </p>
      <h3 className="mb-2.5 text-title-lg">{service.name}</h3>
      <p className="mb-4.5 text-copy">{service.summary}</p>
      <TickList items={service.subServices.map((item) => item.title)} className="grow" />
      <ArrowLink
        href={ROUTES.serviceDetail(service.slug)}
        label={SERVICE_DETAIL.learnMoreLabel}
        context={service.name}
        className="mt-5.5 self-start"
      />
    </Card>
  );
}
