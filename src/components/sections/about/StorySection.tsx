import Image from "next/image";

import { ValueItem } from "@/components/sections/about/ValueItem";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_STORY, VALUES } from "@/constants/about";
import { IMAGES } from "@/constants/images";

export function StorySection() {
  const { eyebrow, title, paragraphs } = ABOUT_STORY;

  return (
    <Section>
      <Container className="grid items-center gap-15 lg:grid-cols-2">
        <FadeIn>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            size="md"
            align="left"
            className="mb-4.5"
          />
          <div className="space-y-3.5">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-7.5 grid gap-5 md:grid-cols-2">
            {VALUES.map((value) => (
              <ValueItem key={value.title} {...value} />
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={2}>
          <div className="relative aspect-square overflow-hidden rounded-panel after:absolute after:-right-12.5 after:-bottom-12.5 after:size-42.5 after:rounded-full after:bg-accent">
            <Image
              src={IMAGES.aboutOffice.src}
              alt={IMAGES.aboutOffice.alt}
              fill
              sizes="(min-width: 68.8125rem) 536px, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
