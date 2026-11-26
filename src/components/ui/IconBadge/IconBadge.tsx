import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import type { IconComponent } from "@/types";

const iconBadgeVariants = cva("grid shrink-0 place-items-center bg-accent text-heading", {
  variants: {
    size: {
      sm: "size-10 rounded-icon [&>svg]:size-4.5",
      md: "size-12 rounded-icon-md [&>svg]:size-5",
      lg: "size-16 rounded-badge [&>svg]:size-7",
      xl: "size-19 rounded-badge-lg [&>svg]:size-8",
    },
  },
  defaultVariants: { size: "lg" },
});

interface IconBadgeProps extends VariantProps<typeof iconBadgeVariants> {
  icon: IconComponent;
  className?: string;
}

export function IconBadge({ icon: Icon, size, className }: IconBadgeProps) {
  return (
    <span className={cn(iconBadgeVariants({ size }), className)}>
      <Icon aria-hidden="true" />
    </span>
  );
}
