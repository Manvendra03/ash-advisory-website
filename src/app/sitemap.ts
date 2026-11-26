import type { MetadataRoute } from "next";

import { ROUTES } from "@/constants/routes";
import { SERVICES } from "@/constants/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ROUTES.HOME,
    ROUTES.ABOUT,
    ROUTES.TEAM,
    ROUTES.SERVICES,
    ...SERVICES.map((service) => ROUTES.serviceDetail(service.slug)),
    ROUTES.CAREERS,
    ROUTES.CONTACT,
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
