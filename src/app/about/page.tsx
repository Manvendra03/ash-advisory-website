import { PillarsSection } from "@/components/sections/about/PillarsSection";
import { StorySection } from "@/components/sections/about/StorySection";
import { CtaSection } from "@/components/ui/CtaSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { ABOUT_BANNER, ABOUT_CTA } from "@/constants/about";
import { IMAGES } from "@/constants/images";
import { BREADCRUMB_LABELS } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ ...PAGE_SEO.about, path: ROUTES.ABOUT });

export default function AboutPage() {
  return (
    <>
      <PageBanner
        {...ABOUT_BANNER}
        variant="dark"
        backgroundImage={IMAGES.aboutBanner}
        breadcrumbs={[
          { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
          { label: BREADCRUMB_LABELS.aboutUs },
        ]}
      />
      <StorySection />
      <PillarsSection />
      <CtaSection {...ABOUT_CTA} />
    </>
  );
}
