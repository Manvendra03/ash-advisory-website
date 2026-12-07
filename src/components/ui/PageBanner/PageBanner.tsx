import { cva, type VariantProps } from "class-variance-authority";
import Image from "next/image";
import type { ReactNode } from "react";

import { Breadcrumbs, type Breadcrumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import type { BannerContent, ImageAsset } from "@/types";

const bannerVariants = cva(
  "relative overflow-hidden before:pointer-events-none before:absolute before:rounded-full",
  {
    variants: {
      variant: {
        light:
          "border-b border-line bg-bg-banner pt-20 pb-25 before:-top-82.5 before:-right-57.5 before:size-227.5 before:border-95 before:border-blue-ring after:absolute after:-bottom-20 after:-left-20 after:size-40 after:rounded-full after:bg-accent",
        dark: "border-b-9 border-accent bg-service-banner py-22.5 text-white before:-top-20 before:-right-65 before:size-270 before:border-130 before:border-white/5 lg:py-35",
      },
    },
    defaultVariants: { variant: "light" },
  },
);

interface PageBannerProps extends BannerContent, VariantProps<typeof bannerVariants> {
  breadcrumbs?: readonly Breadcrumb[];
  /** Buttons rendered below the lead text. */
  actions?: ReactNode;
  /** Right-hand column (dark banner). */
  aside?: ReactNode;
  /** Photo behind the text, tinted navy. Use with the dark banner. */
  backgroundImage?: ImageAsset;
  /** About half the height: tighter spacing and a smaller title. Use with the dark banner. */
  compact?: boolean;
}

export function PageBanner({
  variant = "light",
  breadcrumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  backgroundImage,
  compact = false,
}: PageBannerProps) {
  const isDark = variant === "dark";

  return (
    <div className={cn(bannerVariants({ variant }), compact && "py-14 lg:py-20.5")}>
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage.src}
            alt={backgroundImage.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <span
            className="absolute inset-0 bg-linear-to-r from-navy/95 via-navy/80 to-navy/40"
            aria-hidden="true"
          />
        </>
      )}
      <Container
        className={cn("relative z-10", aside && "grid items-center gap-15 lg:grid-cols-banner")}
      >
        <div>
          {breadcrumbs && (
            <Breadcrumbs
              items={breadcrumbs}
              tone={isDark ? "dark" : "light"}
              className={isDark ? "mb-11.5" : "mb-10"}
            />
          )}
          <Eyebrow tone={isDark ? "gold" : "blue"} className={cn(compact && "mb-1")}>
            {eyebrow}
          </Eyebrow>
          <h1
            className={cn(
              "font-bold",
              compact
                ? "mb-2 text-h1 tracking-title text-white"
                : isDark
                  ? "mt-1 mb-8 text-display tracking-display text-white"
                  : "text-h1 tracking-title",
            )}
          >
            {title}
          </h1>
          {lead && (
            <p
              className={cn(
                "font-light",
                isDark
                  ? "mb-11.5 text-lead-banner text-on-dark-lead last:mb-0"
                  : "mt-4 max-w-banner text-lead",
              )}
            >
              {lead}
            </p>
          )}
          {actions}
        </div>
        {aside}
      </Container>
    </div>
  );
}
