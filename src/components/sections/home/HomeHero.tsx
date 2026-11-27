import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_HERO } from "@/constants/home";
import { IMAGES } from "@/constants/images";
import { ROUTES } from "@/constants/routes";
import { SERVICES } from "@/constants/services";

export function HomeHero() {
  const { eyebrow, title, paragraphs, primaryCta, secondaryCta } = HOME_HERO;

  return (
    <section className="bg-linear-to-b from-bg-soft to-white pt-section-sm text-center md:pt-22">
      <Container>
        <FadeIn>
          <Eyebrow uppercase className="mx-auto">
            {eyebrow}
          </Eyebrow>
          <h1 className="mb-8.5 text-display font-semibold tracking-display">{title}</h1>
        </FadeIn>
        {paragraphs.map((paragraph, index) => (
          <FadeIn key={paragraph} delay={index + 1}>
            <p className="mx-auto mb-5.5 max-w-lead text-lead font-light">{paragraph}</p>
          </FadeIn>
        ))}
        <FadeIn delay={2}>
          <ul className="mx-auto mt-10 flex max-w-chips flex-wrap justify-center gap-3">
            {SERVICES.map((service, index) => (
              <li key={service.slug} className="flex">
                <Chip
                  label={service.shortName}
                  href={ROUTES.serviceDetail(service.slug)}
                  active={index === 0}
                />
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={3} className="mt-8 flex flex-wrap justify-center gap-5.5">
          <Button href={primaryCta.href} withArrowCircle>
            {primaryCta.label}
          </Button>
          <Button href={secondaryCta.href} variant="outline">
            {secondaryCta.label}
            <span className="sr-only"> {secondaryCta.context}</span>
          </Button>
        </FadeIn>
        <FadeIn className="mt-20">
          <div className="relative h-hero-photo overflow-hidden rounded-t-hero">
            <Image
              src={IMAGES.homeHero.src}
              alt={IMAGES.homeHero.alt}
              fill
              preload
              sizes="(min-width: 120rem) 1264px, (min-width: 73.75rem) 1106px, 100vw"
              className="object-cover"
            />
            <span
              className="absolute inset-y-0 left-0 w-6/25 bg-accent clip-slant"
              aria-hidden="true"
            />
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
