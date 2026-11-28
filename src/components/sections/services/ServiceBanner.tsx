import { ServiceJumpNav } from "@/components/sections/services/ServiceJumpNav";
import { Button } from "@/components/ui/Button";
import { PageBanner } from "@/components/ui/PageBanner";
import { BREADCRUMB_LABELS, SERVICE_DETAIL } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { toAnchorId } from "@/lib/format";
import type { Service } from "@/types";

export function ServiceBanner({ service }: { service: Service }) {
  return (
    <PageBanner
      variant="dark"
      breadcrumbs={[
        { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
        { label: BREADCRUMB_LABELS.services, href: ROUTES.SERVICES },
        { label: service.name },
      ]}
      eyebrow={SERVICE_DETAIL.eyebrow}
      title={service.name}
      lead={service.intro}
      actions={
        <Button href={ROUTES.CONTACT} variant="accent" withArrowCircle>
          {SERVICE_DETAIL.bannerCtaLabel}
        </Button>
      }
      aside={
        <ServiceJumpNav
          title={SERVICE_DETAIL.itemsNavLabel}
          links={service.items.map(({ title }) => ({ id: toAnchorId(title), label: title }))}
        />
      }
    />
  );
}
