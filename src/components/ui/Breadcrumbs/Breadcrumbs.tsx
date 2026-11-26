import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";

import { UI_LABELS } from "@/constants/ui";
import { cn } from "@/lib/utils";

export interface Breadcrumb {
  label: string;
  href?: string;
}

const breadcrumbVariants = cva("flex flex-wrap items-center text-regular", {
  variants: {
    tone: {
      light: "[&_[data-separator]]:text-separator [&_a]:text-primary",
      dark: "text-white [&_[aria-current]]:text-on-dark-soft [&_a:hover]:text-accent",
    },
  },
  defaultVariants: { tone: "light" },
});

interface BreadcrumbsProps extends VariantProps<typeof breadcrumbVariants> {
  items: readonly Breadcrumb[];
  className?: string;
}

export function Breadcrumbs({ items, tone, className }: BreadcrumbsProps) {
  return (
    <nav aria-label={UI_LABELS.breadcrumb} className={className}>
      <ol className={cn(breadcrumbVariants({ tone }))}>
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center">
            {index > 0 && (
              <span data-separator className="mx-2.5" aria-hidden="true">
                /
              </span>
            )}
            {item.href ? (
              <Link href={item.href} className="transition-colors">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
