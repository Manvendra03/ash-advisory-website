"use client";

import { ArrowUp } from "lucide-react";

import { BACK_TO_TOP_OFFSET_PX, UI_LABELS } from "@/constants/ui";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { preferredScrollBehavior } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const isVisible = useScrollPosition(BACK_TO_TOP_OFFSET_PX);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: preferredScrollBehavior() })}
      aria-label={UI_LABELS.backToTop}
      className={cn(
        "fixed right-5.5 bottom-5.5 z-30 grid size-12.5 place-items-center rounded-full bg-primary text-white shadow-to-top transition-all hover:bg-accent hover:text-heading",
        isVisible ? "visible opacity-100" : "invisible translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
