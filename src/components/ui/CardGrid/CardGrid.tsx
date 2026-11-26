import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const cardGridVariants = cva("grid gap-7 md:grid-cols-2", {
  variants: { columns: { two: "", three: "lg:grid-cols-3" } },
  defaultVariants: { columns: "three" },
});

type CardGridProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardGridVariants>;

export function CardGrid({ columns, className, ...props }: CardGridProps) {
  return <div className={cn(cardGridVariants({ columns }), className)} {...props} />;
}
