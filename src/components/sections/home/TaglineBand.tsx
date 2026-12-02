import Image from "next/image";

import { FadeIn } from "@/components/ui/FadeIn";
import { IMAGES } from "@/constants/images";

const PILLARS = [
  { word: "Compliance.", note: "Filings done right, on time", tone: "text-white" },
  { word: "Growth.", note: "Advice that scales with you", tone: "text-accent" },
  { word: "Taxation.", note: "Plan smart, pay what's due", tone: "text-white" },
] as const;

export function TaglineBand() {
  return (
    <FadeIn>
      <div className="relative isolate overflow-hidden rounded-4xl bg-linear-to-br from-blue-night via-blue-deep to-blue px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        {/* Decorative rings, clipped inside the card so nothing gets cut awkwardly */}
        <div
          className="pointer-events-none absolute -top-32 -right-24 -z-10 size-96 rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-16 -right-8 -z-10 size-64 rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 size-72 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-14">
          <div className="relative shrink-0">
            <div
              className="absolute -inset-3 rounded-full border-2 border-dashed border-accent/60"
              aria-hidden="true"
            />
            <div className="relative size-44 overflow-hidden rounded-full ring-4 ring-white/20 lg:size-60">
              <Image
                src={IMAGES.aboutBanner.src}
                alt={IMAGES.aboutBanner.alt}
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
            <span
              className="absolute right-1 bottom-3 size-6 rounded-full bg-accent ring-4 ring-blue-deep"
              aria-hidden="true"
            />
          </div>

          <ul className="grid w-full flex-1 gap-6 sm:grid-cols-3 lg:gap-0">
            {PILLARS.map(({ word, note, tone }, i) => (
              <li
                key={word}
                className="text-center sm:text-left lg:px-8 lg:first:pl-0 lg:not-first:border-l lg:not-first:border-white/15"
              >
                <span className="mb-2 block text-sm font-semibold tracking-widest text-white/50">
                  0{i + 1}
                </span>
                <span
                  className={`block text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight font-bold tracking-tight ${tone}`}
                >
                  {word}
                </span>
                <span className="mt-2 block text-sm text-white/70">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </FadeIn>
  );
}
