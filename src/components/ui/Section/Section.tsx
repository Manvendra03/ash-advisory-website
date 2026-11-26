import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const sectionVariants = cva("py-section-sm md:py-section", {
  variants: { background: { white: "bg-white", soft: "bg-bg-soft" } },
  defaultVariants: { background: "white" },
});

type SectionProps = HTMLAttributes<HTMLElement> & VariantProps<typeof sectionVariants>;

export function Section({ background, className, ...props }: SectionProps) {
  return <section className={cn(sectionVariants({ background }), className)} {...props} />;
}
