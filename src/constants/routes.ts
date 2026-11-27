export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  SERVICES: "/services",
  CONTACT: "/contact",
  CONTACT_API: "/api/contact",
  serviceDetail: (slug: string) => `/services/${slug}`,
} as const;
