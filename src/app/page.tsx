import type { Metadata } from "next";

import { TaglineBand } from "@/components/sections/home/TaglineBand";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { IndustriesSection } from "@/components/sections/home/IndustriesSection";
import { ServicesOverview } from "@/components/sections/home/ServicesOverview";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/constants/routes";
import { SEO_CONFIG } from "@/constants/seo";

export const metadata: Metadata = {
  title: { absolute: SEO_CONFIG.defaultTitle },
  alternates: { canonical: ROUTES.HOME },
  openGraph: {
    ...SEO_CONFIG.openGraph,
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.description,
    url: ROUTES.HOME,
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ServicesOverview />
      <Section>
        <Container>
          <TaglineBand />
        </Container>
      </Section>
      <IndustriesSection />
    </>
  );
}
