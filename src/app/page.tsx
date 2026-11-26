import type { Metadata } from "next";

import { CallCard } from "@/components/sections/home/CallCard";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { IndustriesSection } from "@/components/sections/home/IndustriesSection";
import { PartnersSection } from "@/components/sections/home/PartnersSection";
import { ServicesOverview } from "@/components/sections/home/ServicesOverview";
import { StatsGrid } from "@/components/sections/home/StatsGrid";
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
      <PartnersSection />
      <Section>
        <Container>
          <CallCard />
          <StatsGrid />
        </Container>
      </Section>
      <IndustriesSection />
    </>
  );
}
