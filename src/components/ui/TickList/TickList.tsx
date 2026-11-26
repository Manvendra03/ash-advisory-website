import { CircleCheck } from "lucide-react";

import { cn } from "@/lib/utils";

interface TickListProps {
  items: readonly string[];
  className?: string;
}

export function TickList({ items, className }: TickListProps) {
  return (
    <ul className={cn("space-y-2.5 pb-2.5 text-copy", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CircleCheck className="mt-1 size-4.5 shrink-0 text-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
