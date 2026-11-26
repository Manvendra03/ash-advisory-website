import type { BannerContent, CtaContent, HeadingContent } from "@/types";

import { ROUTES } from "./routes";
import { SITE_CONFIG } from "./site";

export const BREADCRUMB_LABELS = {
  home: "Home",
  about: "About",
  aboutUs: "About Us",
  team: "Our Team",
  services: "Services",
  careers: "Careers",
  contact: "Contact",
} as const;

export const TEAM_PAGE = {
  banner: {
    eyebrow: "Our Team",
    title: `The People Behind ${SITE_CONFIG.name}.`,
    lead: "Qualified professionals who combine technical depth with a practical, business-first mindset.",
  },
  partners: { eyebrow: "Leadership", title: "Our Partners" },
  seniorTeam: { eyebrow: "Professionals", title: "Senior Team" },
  cta: {
    eyebrow: "Careers",
    title: "Want to Join Our Team?",
    text: "We're always looking for curious, driven professionals.",
    buttonLabel: "View Careers →",
    href: ROUTES.CAREERS,
  },
} as const satisfies {
  banner: BannerContent;
  partners: HeadingContent;
  seniorTeam: HeadingContent;
  cta: CtaContent;
};

export const SERVICES_PAGE = {
  banner: {
    eyebrow: "Our Expertise",
    title: "Services",
    lead: "Tax, assurance and advisory services delivered by specialists and coordinated by one team.",
  },
  list: { eyebrow: "Our Expertise", title: "What We Offer" },
  cta: {
    eyebrow: "Let's Talk",
    title: "Grow Your Business With Us",
    text: "Tell us where you are today — we'll help you plan where you want to be.",
    buttonLabel: "Get In Touch →",
    href: ROUTES.CONTACT,
  },
} as const satisfies { banner: BannerContent; list: HeadingContent; cta: CtaContent };

export const SERVICE_DETAIL = {
  bannerCtaLabel: "Contact Us",
  enquireLabel: "Enquire Now",
  deliverablesTitle: "What We Deliver",
  learnMoreLabel: "Learn More",
  cta: {
    eyebrow: "Let's Talk",
    title: "Grow Your Business",
    text: "Speak with our specialists about your requirements.",
    buttonLabel: "Get In Touch →",
    href: ROUTES.CONTACT,
  },
} as const satisfies {
  bannerCtaLabel: string;
  enquireLabel: string;
  deliverablesTitle: string;
  learnMoreLabel: string;
  cta: CtaContent;
};

export const CAREERS_PAGE = {
  banner: {
    eyebrow: "Join Us",
    title: "Grow Your Career With Us.",
    lead: "Work directly with partners on real client engagements across tax, audit and advisory, with structured training and mentorship.",
  },
  openings: { eyebrow: "Current Openings", title: "Open Positions" },
  applyLabel: "Apply",
  cvBox: {
    title: "Don't see a suitable role?",
    textBefore: "Send your CV to",
    textAfter: "and we'll reach out when a matching opportunity opens up.",
  },
} as const satisfies {
  banner: BannerContent;
  openings: HeadingContent;
  applyLabel: string;
  cvBox: Record<string, string>;
};

export const CONTACT_PAGE = {
  banner: { eyebrow: "Let's Talk", title: "Speak With Our Experts." },
  form: { eyebrow: "Get In Touch", title: "Fill The Form Below" },
  info: { email: "Email:", phone: "Phone:", address: "Address:" },
} as const satisfies {
  banner: BannerContent;
  form: HeadingContent;
  info: Record<string, string>;
};

export const NOT_FOUND_PAGE = {
  banner: {
    eyebrow: "Error 404",
    title: "Page Not Found.",
    lead: "The page you are looking for may have moved or no longer exists.",
  },
  buttonLabel: "Back to Home",
} as const satisfies { banner: BannerContent; buttonLabel: string };

export const FOOTER_CONTENT = {
  servicesTitle: "Our Services",
  contactTitle: "Contact Info",
} as const;
