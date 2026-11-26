import { Eye, Gem, Lightbulb, Rocket, ShieldCheck, Target, Users } from "lucide-react";

import type { BannerContent, CtaContent, FeatureItem } from "@/types";

import { ROUTES } from "./routes";
import { SITE_CONFIG } from "./site";

export const ABOUT_BANNER: BannerContent = {
  eyebrow: "About Us",
  title: "Built on Trust, Driven by Clarity.",
  lead: "Practical, principled advice from a team that takes the time to understand your business.",
};

export const ABOUT_STORY = {
  eyebrow: "Our Story",
  title: "Who We Are",
  paragraphs: [
    `${SITE_CONFIG.name} began in ${SITE_CONFIG.foundedYear} with a simple belief: businesses deserve accounting and tax advice that is accurate, proactive and explained in plain language. From our office in ${SITE_CONFIG.city}, we have grown into a multi-disciplinary practice serving clients across India and overseas.`,
    "Our partners and professionals handle everything from routine compliance to complex advisory mandates — always with careful work, clear communication and a genuine interest in our clients' long-term success.",
  ],
} as const;

export const VALUES: readonly FeatureItem[] = [
  { icon: ShieldCheck, title: "Integrity", description: "Independent, ethical advice — always." },
  { icon: Target, title: "Precision", description: "Accuracy and attention to detail." },
  { icon: Lightbulb, title: "Insight", description: "Advice that looks ahead, not just back." },
  { icon: Users, title: "Partnership", description: "Relationships that last for years." },
];

export const PILLARS: readonly FeatureItem[] = [
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the most trusted financial partner for growing businesses — known for quality, responsiveness and integrity.",
  },
  {
    icon: Rocket,
    title: "Our Mission",
    description:
      "To simplify compliance and empower decision-making through timely, practical and technology-enabled services.",
  },
  {
    icon: Gem,
    title: "Our Approach",
    description:
      "Partner-led engagements, clear timelines and a single point of contact, so you always know where things stand.",
  },
];

export const ABOUT_CTA: CtaContent = {
  eyebrow: "Get In Touch",
  title: "Grow Your Business With Us",
  text: "Let's discuss how we can support your next stage of growth.",
  buttonLabel: "Get In Touch →",
  href: ROUTES.CONTACT,
};
