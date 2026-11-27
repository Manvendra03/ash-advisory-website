import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-3.5 border-2 border-transparent font-medium whitespace-nowrap transition-all disabled:cursor-wait disabled:opacity-70",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white shadow-btn-primary hover:bg-primary-hover",
        accent: "bg-accent text-heading hover:bg-accent-hover",
        outline: "border-line bg-white text-heading hover:border-primary hover:text-primary",
        white: "bg-white text-heading hover:bg-accent",
      },
      size: {
        pill: "rounded-pill px-8 py-3 text-regular md:text-ui",
        nav: "rounded-btn px-6 py-2 text-regular shadow-none",
      },
      withArrowCircle: { true: "", false: "" },
    },
    compoundVariants: [
      { variant: "outline", size: "pill", className: "px-10" },
      { variant: "white", size: "pill", className: "py-3 md:text-regular" },
      { withArrowCircle: true, size: "pill", className: "pr-3" },
    ],
    defaultVariants: { variant: "primary", size: "pill", withArrowCircle: false },
  },
);

const arrowCircleVariants = cva(
  "grid size-9 place-items-center rounded-full transition-transform group-hover:translate-x-0.75",
  {
    variants: {
      variant: {
        primary: "bg-accent text-heading",
        accent: "bg-surface-dark text-white",
        outline: "bg-primary-soft text-primary",
        white: "bg-primary-soft text-primary",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
  className?: string;
};

type LinkButtonProps = ButtonBaseProps & { href: string; onClick?: () => void };

type NativeButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant, size, withArrowCircle, className, children, ...rest } = props;
  const classes = cn(buttonVariants({ variant, size, withArrowCircle }), className);
  const content = (
    <>
      {children}
      {withArrowCircle && (
        <span className={arrowCircleVariants({ variant })}>
          <ArrowRight className="size-4.5" aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <Link {...rest} className={classes}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest;
  return (
    <button type={type} {...buttonProps} className={classes}>
      {content}
    </button>
  );
}
