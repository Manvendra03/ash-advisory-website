"use client";

import type { ReactNode } from "react";

import { MOTION } from "@/constants/ui";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const DELAY_CLASSES = ["", "animation-delay-100", "animation-delay-200", "animation-delay-300"];

interface FadeInProps {
  children: ReactNode;
  /** Stagger step: 0–3, in increments of 100ms. */
  delay?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({
    threshold: MOTION.fadeInVisibility,
    rootMargin: MOTION.fadeInRootMargin,
  });

  return (
    <div
      ref={ref}
      className={cn(
        isInView ? "animate-fade-up" : "opacity-0 motion-reduce:opacity-100 noscript:opacity-100",
        "motion-reduce:animate-none",
        DELAY_CLASSES[delay],
        className,
      )}
    >
      {children}
    </div>
  );
}
