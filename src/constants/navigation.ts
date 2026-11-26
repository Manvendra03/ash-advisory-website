import type { LinkItem, NavItem } from "@/types";

import { ROUTES } from "./routes";
import { SERVICES } from "./services";

export const MAIN_NAV: readonly NavItem[] = [
  { label: "Home", href: ROUTES.HOME },
  {
    label: "About",
    href: ROUTES.ABOUT,
    children: [
      { label: "About Us", href: ROUTES.ABOUT },
      { label: "Our Team", href: ROUTES.TEAM },
    ],
  },
  {
    label: "Services",
    href: ROUTES.SERVICES,
    children: [
      ...SERVICES.map((service) => ({
        label: service.shortName,
        href: ROUTES.serviceDetail(service.slug),
      })),
      { label: "All Services", href: ROUTES.SERVICES },
    ],
  },
  { label: "Careers", href: ROUTES.CAREERS },
  { label: "Contact", href: ROUTES.CONTACT },
];

export const FOOTER_LINKS: readonly LinkItem[] = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About Us", href: ROUTES.ABOUT },
];

export const HEADER_CTA: LinkItem = { label: "Let's Talk", href: ROUTES.CONTACT };
