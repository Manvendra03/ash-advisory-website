import { ROUTES } from "./routes";
import { SITE_CONFIG } from "./site";

export const HOME_HERO = {
  eyebrow: `Chartered Accountants in ${SITE_CONFIG.city}`,
  title: "Tax, GST & compliance,",
  titleHighlight: "handled with care",
  text: "We help businesses, professionals and families stay compliant, plan with confidence and make better financial decisions.",
  primaryCta: { label: "Let's Talk", href: ROUTES.CONTACT },
  secondaryCta: { label: "Our Services", href: ROUTES.SERVICES },
  badge: { title: "One firm, start to finish", text: "Registration, filing and advisory" },
} as const;

export const HOME_SECTIONS = {
  services: { eyebrow: "Our Services", title: "What We Offer" },
  partners: { eyebrow: "Leadership", title: "Meet Our Partners" },
  industries: { title: "Industries We Serve" },
} as const;

export const CALL_CARD = {
  eyebrow: "Call Us",
  text: "We go beyond compliance to build long-term partnerships — with practical guidance, timely insight and advice that grows with your business.",
  buttonLabel: "Let's Talk →",
  href: ROUTES.CONTACT,
} as const;
