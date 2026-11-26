import { Button } from "@/components/ui/Button";
import { PageBanner } from "@/components/ui/PageBanner";
import { BREADCRUMB_LABELS, NOT_FOUND_PAGE } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";

export const metadata = PAGE_SEO.notFound;

export default function NotFound() {
  return (
    <PageBanner
      {...NOT_FOUND_PAGE.banner}
      breadcrumbs={[
        { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
        { label: PAGE_SEO.notFound.title },
      ]}
      actions={
        <Button href={ROUTES.HOME} withArrowCircle className="mt-8">
          {NOT_FOUND_PAGE.buttonLabel}
        </Button>
      }
    />
  );
}
