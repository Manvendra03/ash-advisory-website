import type { ImageAsset } from "@/types";

/** [REPLACE] point `src` at real photos placed in /public/images. */
export const IMAGES = {
  homeHero: { src: "/images/home-hero.jpg", alt: "A professional reviewing and signing documents" },
  aboutOffice: {
    src: "/images/about-office.jpg",
    alt: "A bright office lounge with chairs and desks",
  },
  // Decorative: sits behind the banner text, so it needs no description.
  aboutBanner: { src: "/images/about-banner.jpg", alt: "" },
  contactBanner: { src: "/images/contact-banner.jpg", alt: "" },
} as const satisfies Record<string, ImageAsset>;
