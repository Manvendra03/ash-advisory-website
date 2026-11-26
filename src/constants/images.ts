import type { ImageAsset } from "@/types";

import { SITE_CONFIG } from "./site";

/** [REPLACE] point `src` at real photos placed in /public/images. */
export const IMAGES = {
  homeHero: { src: "/images/team.svg", alt: `The team at ${SITE_CONFIG.name}` },
  aboutOffice: { src: "/images/office.svg", alt: `The ${SITE_CONFIG.name} office` },
} as const satisfies Record<string, ImageAsset>;
