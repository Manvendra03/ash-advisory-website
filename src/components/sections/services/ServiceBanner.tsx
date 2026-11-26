import { Button } from "@/components/ui/Button";
import { IconBadge } from "@/components/ui/IconBadge";
import { NumberedList } from "@/components/ui/NumberedList";
import { PageBanner } from "@/components/ui/PageBanner";
import { BREADCRUMB_LABELS, SERVICE_DETAIL } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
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
      eyebrow={service.category}
      title={service.name}
      lead={service.intro}
      actions={
        <Button href={ROUTES.CONTACT} variant="accent" withArrowCircle>
          {SERVICE_DETAIL.bannerCtaLabel}
        </Button>
      }
      aside={
        <div className="rounded-panel border-hairline border-white/14 bg-white/6 px-6 py-8 backdrop-blur-sm md:px-10 md:py-11">
          <IconBadge icon={service.icon} size="xl" className="mb-7.5" />
          <NumberedList items={service.subServices.map((subService) => subService.title)} />
        </div>
      }
    />
  );
}
