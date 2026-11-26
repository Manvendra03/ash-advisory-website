import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const eyebrowVariants = cva(
  "mb-3.5 flex w-fit items-center gap-2.5 text-label font-semibold tracking-label before:size-2.25 before:shrink-0 before:rounded-full before:bg-accent",
  {
    variants: {
      tone: { blue: "text-primary", gold: "text-accent" },
      uppercase: { true: "tracking-eyebrow uppercase", false: "" },
    },
    defaultVariants: { tone: "blue", uppercase: false },
  },
);

type EyebrowProps = HTMLAttributes<HTMLParagraphElement> & VariantProps<typeof eyebrowVariants>;

export function Eyebrow({ tone, uppercase, className, ...props }: EyebrowProps) {
  return <p className={cn(eyebrowVariants({ tone, uppercase }), className)} {...props} />;
}
