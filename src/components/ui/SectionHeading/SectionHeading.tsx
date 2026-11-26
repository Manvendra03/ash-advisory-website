import { cva, type VariantProps } from "class-variance-authority";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

const headingVariants = cva("", {
  variants: {
    size: {
      display: "text-display font-bold tracking-display",
      lg: "text-h1 font-bold tracking-title",
      md: "text-h2",
    },
  },
  defaultVariants: { size: "lg" },
});

interface SectionHeadingProps extends VariantProps<typeof headingVariants> {
  title: string;
  eyebrow?: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  lead,
  size,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div className={cn(isCentered && "text-center", className)}>
      {eyebrow && (
        <Eyebrow uppercase={isCentered} className={cn(isCentered && "mx-auto")}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className={headingVariants({ size })}>{title}</h2>
      {lead && <p className="mt-4 text-lead font-light">{lead}</p>}
    </div>
  );
}
