import { cva } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

const chipVariants = cva(
  "group inline-flex items-center gap-3 rounded-pill border-hairline py-2.5 pr-2.5 pl-5 text-label font-medium text-heading transition-all hover:border-accent hover:bg-accent hover:shadow-chip-active md:pl-6 md:text-ui",
  {
    variants: {
      active: {
        true: "border-accent bg-accent shadow-chip-active",
        false: "border-separator bg-white shadow-form",
      },
    },
    defaultVariants: { active: false },
  },
);

const circleVariants = cva(
  "grid size-8.5 place-items-center rounded-full transition-colors group-hover:bg-surface-dark group-hover:text-white",
  {
    variants: {
      active: { true: "bg-surface-dark text-white", false: "bg-primary-soft text-primary" },
    },
    defaultVariants: { active: false },
  },
);

interface ChipProps {
  label: string;
  href: string;
  active?: boolean;
  className?: string;
}

export function Chip({ label, href, active, className }: ChipProps) {
  return (
    <Link href={href} className={cn(chipVariants({ active }), className)}>
      {label}
      <span className={circleVariants({ active })}>
        <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
