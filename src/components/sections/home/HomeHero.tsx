import { CircleCheck, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_HERO } from "@/constants/home";
import { IMAGES } from "@/constants/images";
import { ROUTES } from "@/constants/routes";
import { SERVICES } from "@/constants/services";

export function HomeHero() {
  const {
    title,
    titleHighlight,
    text,
    primaryCta,
    secondaryCta,
    badge,
    excludedServiceSlugs,
    disclaimer,
  } = HOME_HERO;
  const heroServices = SERVICES.filter(
    (service) => !(excludedServiceSlugs as readonly string[]).includes(service.slug),
  );

  return (
    <section className="bg-linear-to-br from-blue-night via-blue-deep to-blue py-14 lg:py-20">
      <Container className="grid items-center gap-14 lg:grid-cols-hero lg:gap-16">
        <div className="text-center lg:text-left">
          <FadeIn>
            <h1 className="mb-5 text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.08] font-bold tracking-display text-white">
              {title}{" "}
              <span className="relative block text-accent">
                {titleHighlight}
                <span
                  className="absolute -bottom-2 left-0 h-1 w-24 rounded-full bg-white/70 max-lg:left-1/2 max-lg:-translate-x-1/2"
                  aria-hidden="true"
                />
              </span>
            </h1>
          </FadeIn>
          <FadeIn delay={1}>
            <p className="mx-auto mt-7 max-w-job text-base leading-relaxed font-normal text-on-dark-lead lg:mx-0 lg:text-lg">
              {text}
            </p>
          </FadeIn>
          <FadeIn delay={1}>
            <ul className="mx-auto mt-8 grid max-w-job gap-x-6 gap-y-4 text-left sm:grid-cols-2 lg:mx-0">
              {heroServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={ROUTES.serviceDetail(service.slug)}
                    className="flex items-center gap-3 text-regular font-medium text-white transition-colors hover:text-accent"
                  >
                    <CircleCheck className="size-5 shrink-0 text-accent" aria-hidden="true" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={2} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button href={primaryCta.href} variant="accent" withArrowCircle>
              {primaryCta.label}
            </Button>
            <Button
              href={secondaryCta.href}
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:border-white hover:text-white"
            >
              {secondaryCta.label}
            </Button>
          </FadeIn>
          <FadeIn delay={3}>
            <p className="mx-auto mt-8 max-w-job border-t border-white/15 pt-4 text-caption leading-copy text-on-dark-muted lg:mx-0">
              <span className="font-semibold text-white">Disclaimer</span> - {disclaimer}
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={2} className="relative mx-auto w-full max-w-job pb-6 lg:max-w-none">
          <span
            className="absolute top-6 right-0 bottom-0 left-6 rounded-hero bg-accent"
            aria-hidden="true"
          />
          <div className="relative mr-4 aspect-4/3 overflow-hidden rounded-hero lg:aspect-14/15">
            <Image
              src={IMAGES.homeHero.src}
              alt={IMAGES.homeHero.alt}
              fill
              preload
              sizes="(min-width: 68.8125rem) 34rem, (min-width: 48rem) 45rem, 100vw"
              className="object-cover"
            />
          </div>
          <Link
            href={ROUTES.CONTACT}
            className="absolute bottom-0 left-0 flex items-center gap-3.5 rounded-card bg-white py-4 pr-6 pl-4 text-left shadow-dropdown transition-transform hover:-translate-y-0.5"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-icon bg-primary-soft text-primary">
              <ShieldCheck className="size-5.5" aria-hidden="true" />
            </span>
            <p className="leading-copy">
              <span className="block text-label font-semibold text-heading">{badge.title}</span>
              <span className="block text-caption">{badge.text}</span>
            </p>
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
