import type { SiteConfig } from "@/types";

const FIRM_NAME = "Asht Advisory";
const FOUNDED_YEAR = "[YEAR]";
const CITY = "[CITY]";

export const SITE_CONFIG: SiteConfig = {
  name: FIRM_NAME,
  brandText: "ashtadvisory",
  tagline: "Your Growth Partner",
  monogramCaption: "INDIA",
  foundedYear: FOUNDED_YEAR,
  city: CITY,
  country: "India",
  locale: "en-IN",
  description: `At ${FIRM_NAME}, we believe entrepreneurs should spend their energy building businesses, not decoding regulations. Our team simplifies compliance end to end: GST, income tax, company law and more. You get timely, accurate filings and clear advice, without the paperwork stress.`,
  copyright: `© ${new Date().getFullYear()} ${FIRM_NAME}. All Rights Reserved.`,
  logoPath: null,
};

export const DISCLAIMER = `${FIRM_NAME} is a private entity providing legal tech process facilitation. Registrations are issued solely by the respective Government authorities. The content on this website is for general informational purposes only and does NOT constitute legal, tax, accounting, secretarial or professional advice. ${FIRM_NAME} is NOT a law firm, CA firm, CS firm, trademark agent, or representative of any government authority, and does not solicit or advertise professional services. Any services requiring statutory representation are to be performed only by independent, qualified professionals as per applicable law. No assurance or guarantee is given for timelines, approvals or registrations, which are subject to the discretion of the relevant Government authorities. Please visit Disclaimer page for more details.`;
