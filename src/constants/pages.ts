import type { BannerContent, CtaContent, HeadingContent } from "@/types";

import { ROUTES } from "./routes";

export const BREADCRUMB_LABELS = {
  home: "Home",
  about: "About",
  aboutUs: "About Us",
  services: "Services",
  contact: "Contact",
} as const;

export const SERVICES_PAGE = {
  banner: {
    eyebrow: "Our Expertise",
    title: "Services",
    lead: "Tax, GST, registrations, compliance, trademark and consulting services, all handled by one team.",
  },
  jumpNavLabel: "Jump to a service",
  cta: {
    eyebrow: "Let's Talk",
    title: "Grow Your Business With Us",
    text: "Tell us where you are today — we'll help you plan where you want to be.",
    buttonLabel: "Get In Touch →",
    href: ROUTES.CONTACT,
  },
} as const satisfies { banner: BannerContent; jumpNavLabel: string; cta: CtaContent };

export const SERVICE_DETAIL = {
  bannerCtaLabel: "Contact Us",
  enquireLabel: "Enquire Now",
  itemsNavLabel: "Services in this group",
  eyebrow: "Our Services",
  list: { eyebrow: "What's Included", title: "Services We Offer" },
  learnMoreLabel: "Learn More",
  moreItemsSuffix: "more",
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
  itemsNavLabel: string;
  eyebrow: string;
  list: HeadingContent;
  learnMoreLabel: string;
  moreItemsSuffix: string;
  cta: CtaContent;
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
