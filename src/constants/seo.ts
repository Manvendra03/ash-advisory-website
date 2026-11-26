import type { PageSeo, SeoConfig } from "@/types";

import { SITE_CONFIG } from "./site";

export const SEO_CONFIG: SeoConfig = {
  baseUrl: "[https://www.ashtadvisory.in]",
  defaultTitle: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
  titleTemplate: `%s | ${SITE_CONFIG.name}`,
  description: `${SITE_CONFIG.name} (${SITE_CONFIG.brandText}) is a firm of Chartered Accountants offering V-CFO, Income Tax, GST, Audit & Accountancy, International Accounting and specialised advisory services in ${SITE_CONFIG.city}, ${SITE_CONFIG.country}.`,
  keywords: [
    "Chartered Accountants",
    "CA firm",
    "GST",
    "Income Tax",
    "Audit",
    "Virtual CFO",
    SITE_CONFIG.name,
    SITE_CONFIG.brandText,
    SITE_CONFIG.city,
  ],
  openGraph: { type: "website", locale: "en_IN", siteName: SITE_CONFIG.name },
};

export const PAGE_SEO = {
  about: {
    title: "About Us",
    description: `Learn about ${SITE_CONFIG.name}, a chartered accountancy firm in ${SITE_CONFIG.city} offering practical, principled advice.`,
  },
  team: {
    title: "Our Team",
    description: `Meet the partners and senior professionals behind ${SITE_CONFIG.name}.`,
  },
  services: {
    title: "Services",
    description: `Tax, assurance and advisory services from ${SITE_CONFIG.name}, delivered by specialists and coordinated by one team.`,
  },
  careers: {
    title: "Careers",
    description: `Current openings at ${SITE_CONFIG.name}. Work directly with partners across tax, audit and advisory.`,
  },
  contact: {
    title: "Contact",
    description: `Speak with the experts at ${SITE_CONFIG.name}. Email, call or visit our office in ${SITE_CONFIG.city}.`,
  },
  notFound: {
    title: "Page Not Found",
    description: "The page you are looking for could not be found.",
  },
} as const satisfies Record<string, PageSeo>;
