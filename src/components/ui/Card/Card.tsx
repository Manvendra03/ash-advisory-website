import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const cardVariants = cva(
  "flex h-full rounded-card border border-line bg-white transition-all",
  {
    variants: {
      layout: {
        stack:
          "flex-col px-8.5 py-10 hover:-translate-y-1.5 hover:border-transparent hover:shadow-card-hover",
        row: "flex-wrap items-center justify-between gap-6 px-9 py-8.5 hover:-translate-y-0.75 hover:shadow-row-hover",
      },
      align: { start: "", center: "items-center text-center" },
    },
    defaultVariants: { layout: "stack", align: "start" },
  },
);

type CardProps = HTMLAttributes<HTMLElement> & VariantProps<typeof cardVariants>;

export function Card({ layout, align, className, ...props }: CardProps) {
  return <article className={cn(cardVariants({ layout, align }), className)} {...props} />;
}
