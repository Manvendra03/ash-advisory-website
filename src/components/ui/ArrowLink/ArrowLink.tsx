import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface ArrowLinkProps {
  href: string;
  label: string;
  /** Screen-reader text that makes the link meaningful on its own. */
  context: string;
  className?: string;
}

export function ArrowLink({ href, label, context, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 text-copy font-medium text-primary",
        className,
      )}
    >
      <span>
        {label}
        <span className="sr-only"> about {context}</span>
      </span>
      <ArrowRight
        className="size-4 transition-transform group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}
