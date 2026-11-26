export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  TEAM: "/team",
  SERVICES: "/services",
  CAREERS: "/careers",
  CONTACT: "/contact",
  CONTACT_API: "/api/contact",
  serviceDetail: (slug: string) => `/services/${slug}`,
} as const;
