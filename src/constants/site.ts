import type { SiteConfig } from "@/types";

const FIRM_NAME = "Asht Advisory";
const FOUNDED_YEAR = "[YEAR]";
const CITY = "[CITY]";

export const SITE_CONFIG: SiteConfig = {
  name: FIRM_NAME,
  brandText: "ashtadvisory",
  tagline: "Chartered Accountants",
  monogramCaption: "INDIA",
  foundedYear: FOUNDED_YEAR,
  city: CITY,
  country: "India",
  locale: "en-IN",
  description: `Founded in ${FOUNDED_YEAR}, ${FIRM_NAME} is a chartered accountancy firm based in ${CITY}, helping clients with tax, audit, compliance and CFO advisory — with integrity and care.`,
  copyright: `© ${new Date().getFullYear()} ${FIRM_NAME}. All Rights Reserved.`,
  logoPath: null,
};

export const DISCLAIMER =
  "The information on this website is provided on request and is for general information only. It is not intended as a solicitation or advertisement.";
