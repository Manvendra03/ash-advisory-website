import { PillarsSection } from "@/components/sections/about/PillarsSection";
import { StorySection } from "@/components/sections/about/StorySection";
import { CtaSection } from "@/components/ui/CtaSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { ABOUT_BANNER, ABOUT_CTA } from "@/constants/about";
import { IMAGES } from "@/constants/images";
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
        compact
        backgroundImage={IMAGES.aboutBanner}
      />
      <StorySection />
      <PillarsSection />
      <CtaSection {...ABOUT_CTA} />
    </>
  );
}
