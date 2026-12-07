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
    <section className="flex hero-screen flex-col bg-linear-to-br from-blue-night via-blue-deep to-blue pt-4 pb-19 md:py-6">
      <Container className="flex flex-1 flex-col justify-center gap-6 lg:grid lg:grid-cols-hero lg:items-center lg:gap-16">
        <div className="text-center lg:text-left">
          <FadeIn>
            <h1 className="mb-5 text-[clamp(1.75rem,min(5.2vw,8svh),4.25rem)] leading-[1.08] font-bold tracking-display text-white">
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
            <p className="mx-auto mt-6 max-w-job text-[clamp(0.75rem,min(2.2svh,3.5vw),1rem)] leading-normal font-normal text-on-dark-lead md:leading-relaxed lg:mx-0 lg:text-[clamp(0.875rem,2.4svh,1.125rem)]">
              {text}
            </p>
          </FadeIn>
          <FadeIn delay={1}>
            <ul className="mx-auto mt-5 grid max-w-job grid-cols-2 gap-x-4 gap-y-2 text-left md:mt-8 md:gap-x-6 md:gap-y-4 lg:mx-0">
              {heroServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={ROUTES.serviceDetail(service.slug)}
                    className="flex items-center gap-2 text-[clamp(0.75rem,min(2.2svh,3.4vw),1rem)] leading-snug font-medium text-white transition-colors hover:text-accent md:gap-3"
                  >
                    <CircleCheck className="size-5 shrink-0 text-accent" aria-hidden="true" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn
            delay={2}
            className="mt-5 flex flex-wrap justify-center gap-3 md:mt-8 md:gap-4 lg:justify-start"
          >
            <Button
              href={primaryCta.href}
              variant="accent"
              withArrowCircle
              className="max-md:gap-2.5 max-md:py-1 max-md:pr-1.5 max-md:pl-5 max-md:text-small"
            >
              {primaryCta.label}
            </Button>
            <Button
              href={secondaryCta.href}
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:border-white hover:text-white max-md:px-5 max-md:py-2 max-md:text-small"
            >
              {secondaryCta.label}
            </Button>
          </FadeIn>
          <FadeIn delay={3}>
            <p className="mx-auto mt-5 max-w-job border-t border-white/15 pt-3 text-[clamp(0.6875rem,min(1.8svh,3vw),0.8125rem)] leading-normal text-on-dark-muted md:mt-8 md:pt-4 lg:mx-0">
              <span className="font-semibold text-white">Disclaimer</span> - {disclaimer}
            </p>
          </FadeIn>
        </div>
        {/* Takes the leftover height on tall phones/tablets; hidden where it would not fit. */}
        <FadeIn
          delay={2}
          className="relative mx-auto min-h-40 w-full max-w-job flex-1 pb-6 lg:h-[min(36rem,calc(100svh-var(--spacing-header)-4rem))] lg:max-w-none max-lg:[@media(height<53rem)]:hidden"
        >
          <span
            className="absolute top-6 right-0 bottom-0 left-6 rounded-hero bg-accent"
            aria-hidden="true"
          />
          <div className="absolute top-0 right-4 bottom-6 left-0 overflow-hidden rounded-hero">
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
