import type { PageSeo, SeoConfig } from "@/types";

import { SITE_CONFIG } from "./site";

export const SEO_CONFIG: SeoConfig = {
  baseUrl: "https://www.ashtadvisory.in",
  defaultTitle: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
  titleTemplate: `%s | ${SITE_CONFIG.name}`,
  description: `${SITE_CONFIG.name} (${SITE_CONFIG.brandText}) is a firm of Chartered Accountants offering income tax and accounting, GST, company registration, trademark, startup, MCA compliance, import-export, licensing, certification and consulting services in ${SITE_CONFIG.city}, ${SITE_CONFIG.country}.`,
  keywords: [
    "Chartered Accountants",
    "CA firm",
    "GST",
    "Income Tax",
    "Company Registration",
    "LLP Registration",
    "Trademark Registration",
    "MCA Compliance",
    "Import Export Code",
    SITE_CONFIG.name,
    SITE_CONFIG.brandText,
    SITE_CONFIG.city,
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_CONFIG.name }],
  },
};

export const PAGE_SEO = {
  about: {
    title: "About Us",
    description: `Learn about ${SITE_CONFIG.name}, a chartered accountancy firm in ${SITE_CONFIG.city} offering practical, principled advice.`,
  },
  services: {
    title: "Services",
    description: `Tax, GST, registration, compliance, trademark and consulting services from ${SITE_CONFIG.name}.`,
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
