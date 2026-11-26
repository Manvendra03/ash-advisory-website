import { CvBox } from "@/components/sections/careers/CvBox";
import { JobCard } from "@/components/sections/careers/JobCard";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageBanner } from "@/components/ui/PageBanner";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JOB_OPENINGS } from "@/constants/careers";
import { BREADCRUMB_LABELS, CAREERS_PAGE } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ ...PAGE_SEO.careers, path: ROUTES.CAREERS });

export default function CareersPage() {
  return (
    <>
      <PageBanner
        {...CAREERS_PAGE.banner}
        breadcrumbs={[
          { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
          { label: BREADCRUMB_LABELS.careers },
        ]}
      />
      <Section>
        <Container>
          <FadeIn>
            <SectionHeading {...CAREERS_PAGE.openings} size="md" align="left" className="mb-10" />
          </FadeIn>
          <div className="space-y-5.5">
            {JOB_OPENINGS.map((job) => (
              <FadeIn key={job.id}>
                <JobCard job={job} />
              </FadeIn>
            ))}
          </div>
          <FadeIn className="mt-15.5">
            <CvBox />
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
