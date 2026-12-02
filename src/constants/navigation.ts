import type { LinkItem, NavItem } from "@/types";

import { CONTACT_INFO } from "./contact";
import { ROUTES } from "./routes";
import { SERVICES } from "./services";

export const MAIN_NAV: readonly NavItem[] = [
  { label: "Home", href: ROUTES.HOME },
  {
    label: "Services",
    href: ROUTES.SERVICES,
    children: [
      ...SERVICES.map((service) => ({
        label: service.name,
        href: ROUTES.serviceDetail(service.slug),
      })),
      { label: "All Services", href: ROUTES.SERVICES },
    ],
  },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Contact Us", href: ROUTES.CONTACT },
];

export const FOOTER_LINKS: readonly LinkItem[] = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About Us", href: ROUTES.ABOUT },
];

export const HEADER_CTA: LinkItem = { label: "Book a Call now", href: CONTACT_INFO.phoneHref };
