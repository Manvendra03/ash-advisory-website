"use client";

import { preferredScrollBehavior } from "@/lib/motion";
import { padNumber, subSectionId } from "@/lib/utils";

export function NumberedList({ items }: { items: readonly string[] }) {
  const handleSelect = (index: number) => {
    document
      .getElementById(subSectionId(index))
      ?.scrollIntoView({ behavior: preferredScrollBehavior(), block: "start" });
  };

  return (
    <ol>
      {items.map((item, index) => (
        <li key={item}>
          <button
            type="button"
            onClick={() => handleSelect(index)}
            className="group flex w-full items-center gap-5 py-3.5 text-left text-regular leading-normal font-medium text-white transition-colors hover:text-accent md:text-title-sm"
          >
            <span className="grid h-8 w-12 shrink-0 place-items-center rounded-pill bg-white/12 text-small font-semibold transition-colors group-hover:bg-accent group-hover:text-heading">
              {padNumber(index + 1)}
            </span>
            {item}
          </button>
        </li>
      ))}
    </ol>
  );
}
