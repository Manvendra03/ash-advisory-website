import { ROUTES } from "./routes";
import { SITE_CONFIG } from "./site";

export const HOME_HERO = {
  eyebrow: "About Us",
  title: "Who Are We",
  paragraphs: [
    `Founded in ${SITE_CONFIG.foundedYear}, ${SITE_CONFIG.name} is a chartered accountancy firm based in ${SITE_CONFIG.city}. We help businesses, professionals and families stay compliant, plan with confidence and make better financial decisions.`,
    `${SITE_CONFIG.name} is powered by a team of [XX]+ professionals, including [X] Chartered Accountants. Together we bring hands-on expertise in tax, audit, compliance and CFO advisory, with solutions shaped around each client's needs.`,
  ],
  primaryCta: { label: "Let's Talk", href: ROUTES.CONTACT },
  secondaryCta: { label: "Learn More", href: ROUTES.ABOUT, context: "about us" },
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
