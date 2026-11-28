import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactInfoCard } from "@/components/sections/contact/ContactInfoCard";
import { MapEmbed } from "@/components/sections/contact/MapEmbed";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageBanner } from "@/components/ui/PageBanner";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/constants/images";
import { BREADCRUMB_LABELS, CONTACT_PAGE } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { PAGE_SEO } from "@/constants/seo";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ ...PAGE_SEO.contact, path: ROUTES.CONTACT });

export default function ContactPage() {
  return (
    <>
      <PageBanner
        variant="dark"
        backgroundImage={IMAGES.contactBanner}
        {...CONTACT_PAGE.banner}
        breadcrumbs={[
          { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
          { label: BREADCRUMB_LABELS.contact },
        ]}
      />
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-contact">
            <FadeIn>
              <ContactInfoCard />
            </FadeIn>
            <FadeIn delay={1} className="min-w-0">
              <div className="h-full rounded-panel border border-line bg-white px-6 py-9 shadow-form md:px-12.5 md:py-14">
                <SectionHeading {...CONTACT_PAGE.form} size="md" align="left" className="mb-7" />
                <ContactForm />
              </div>
            </FadeIn>
          </div>
          <FadeIn>
            <MapEmbed />
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
