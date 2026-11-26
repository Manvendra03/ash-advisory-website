import { PeopleSection } from "@/components/sections/team/PeopleSection";
import { CtaSection } from "@/components/ui/CtaSection";
import { PageBanner } from "@/components/ui/PageBanner";
import { BREADCRUMB_LABELS, TEAM_PAGE } from "@/constants/pages";
import { PARTNERS } from "@/constants/partners";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { SENIOR_TEAM } from "@/constants/team";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ ...PAGE_SEO.team, path: ROUTES.TEAM });

export default function TeamPage() {
  return (
    <>
      <PageBanner
        {...TEAM_PAGE.banner}
        breadcrumbs={[
          { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
          { label: BREADCRUMB_LABELS.about, href: ROUTES.ABOUT },
          { label: BREADCRUMB_LABELS.team },
        ]}
      />
      <PeopleSection heading={TEAM_PAGE.partners} people={PARTNERS} />
      <PeopleSection
        heading={TEAM_PAGE.seniorTeam}
        people={SENIOR_TEAM}
        background="soft"
        avatarSize="md"
      />
      <CtaSection {...TEAM_PAGE.cta} />
    </>
  );
}
