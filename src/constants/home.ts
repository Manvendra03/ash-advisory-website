import { ROUTES } from "./routes";
import { SITE_CONFIG } from "./site";

export const HOME_HERO = {
  title: "Your",
  titleHighlight: "Growth Partner",
  excludedServiceSlugs: ["business-registration-license", "certificates"],
  disclaimer: `${SITE_CONFIG.name} is providing professional advisory and process facilitation. Registrations and approvals are issued solely by the relevant authorities.This is not a government website`,
  text: "We help businesses, professionals and families stay compliant, plan with confidence and make better financial decisions.",
  primaryCta: { label: "Let's Talk", href: ROUTES.CONTACT },
  secondaryCta: { label: "Our Services", href: ROUTES.SERVICES },
  badge: { title: "Ideas to Success", text: "Registration, filing and advisory" },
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
