import { ShieldCheck } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_HERO } from "@/constants/home";
import { IMAGES } from "@/constants/images";
import { STATS } from "@/constants/stats";

export function HomeHero() {
  const { eyebrow, title, titleHighlight, text, primaryCta, secondaryCta, badge } = HOME_HERO;

  return (
    <section className="bg-linear-to-b from-bg-soft to-white py-12 lg:py-18">
      <Container className="grid items-center gap-14 lg:grid-cols-hero lg:gap-16">
        <div className="text-center lg:text-left">
          <FadeIn>
            <Eyebrow uppercase className="mx-auto lg:mx-0">
              {eyebrow}
            </Eyebrow>
            <h1 className="mb-6 text-hero font-semibold tracking-display text-balance">
              {title} <span className="block text-primary">{titleHighlight}</span>
            </h1>
          </FadeIn>
          <FadeIn delay={1}>
            <p className="mx-auto max-w-job text-lead font-light lg:mx-0">{text}</p>
          </FadeIn>
          <FadeIn delay={2} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button href={primaryCta.href} withArrowCircle>
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} variant="outline">
              {secondaryCta.label}
            </Button>
          </FadeIn>
          <FadeIn delay={3}>
            <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-t border-line pt-7">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse justify-end px-3 lg:px-6 lg:first:pl-0"
                >
                  <dt className="text-small leading-copy">{stat.label}</dt>
                  <dd className="text-phone font-semibold text-heading">
                    {stat.value}
                    {stat.suffix}
                  </dd>
                </div>
              ))}
            </dl>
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
          <div className="absolute bottom-0 left-0 flex items-center gap-3.5 rounded-card bg-white py-4 pr-6 pl-4 text-left shadow-dropdown">
            <span className="grid size-11 shrink-0 place-items-center rounded-icon bg-primary-soft text-primary">
              <ShieldCheck className="size-5.5" aria-hidden="true" />
            </span>
            <p className="leading-copy">
              <span className="block text-label font-semibold text-heading">{badge.title}</span>
              <span className="block text-caption">{badge.text}</span>
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
