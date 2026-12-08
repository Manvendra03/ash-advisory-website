"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";

import { SEARCH_COPY } from "@/constants/ui";
import { searchServices } from "@/lib/search";
import { cn } from "@/lib/utils";

/** Header search input with a results dropdown. */
export function SearchBar({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const pathname = usePathname();
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const listId = useId();
  const results = searchServices(query);
  const optionId = (index: number) => `${listId}-${index}`;

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setQuery("");
    setIsOpen(false);
  }

  const moveTo = (index: number) => {
    setActiveIndex(index);
    document.getElementById(optionId(index))?.scrollIntoView({ block: "nearest" });
  };

  // Blurring also dismisses the on-screen keyboard on phones.
  const finish = () => {
    setQuery("");
    setIsOpen(false);
    setActiveIndex(0);
    inputRef.current?.blur();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) return setIsOpen(true);
      if (!results.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      moveTo((activeIndex + step + results.length) % results.length);
      return;
    }
    const active = results[activeIndex];
    if (event.key === "Enter" && isOpen && active) {
      event.preventDefault();
      finish();
      router.push(active.href);
    }
  };

  const handleBlur = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  };

  return (
    <div role="search" onBlur={handleBlur} className={cn("relative", className)}>
      <div className="flex h-11 items-center gap-2.5 rounded-pill border border-line bg-input pr-2 pl-4 transition-colors focus-within:border-primary focus-within:bg-white">
        <Search className="size-4.5 shrink-0 text-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen && results.length > 0}
          aria-controls={listId}
          aria-activedescendant={isOpen && results.length ? optionId(activeIndex) : undefined}
          aria-label={SEARCH_COPY.title}
          placeholder={SEARCH_COPY.placeholder}
          autoComplete="off"
          enterKeyHint="search"
          value={query}
          onFocus={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            moveTo(0);
          }}
          onKeyDown={handleKeyDown}
          className="h-full w-full min-w-0 text-regular text-ellipsis text-heading outline-none placeholder:text-muted lg:text-label"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
              inputRef.current?.focus();
            }}
            aria-label={SEARCH_COPY.clear}
            className="shrink-0 rounded-pill p-1.5 text-muted hover:text-heading"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div
        // Keeps focus in the input while the list is clicked or scrolled by its scrollbar.
        onMouseDown={(event) => event.preventDefault()}
        className={cn(
          "absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-menu border border-line bg-white shadow-dropdown md:right-auto md:left-1/2 md:w-96 md:-translate-x-1/2",
          !isOpen && "hidden",
        )}
      >
        <ul
          id={listId}
          role="listbox"
          aria-label={SEARCH_COPY.results}
          className={cn(
            "max-h-[min(24rem,55dvh)] overflow-y-auto overscroll-contain",
            results.length > 0 && "p-2",
          )}
        >
          {results.map(({ title, href, parent, icon: Icon }, index) => (
            <li key={href} role="presentation">
              <Link
                id={optionId(index)}
                role="option"
                aria-selected={index === activeIndex}
                tabIndex={-1}
                href={href}
                onClick={finish}
                onMouseMove={() => setActiveIndex(index)}
                className="flex items-center gap-3 rounded-item px-2.5 py-2 aria-selected:bg-bg-soft"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-icon bg-primary-soft text-primary">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="min-w-0 grow leading-copy">
                  <span className="block text-label font-medium text-heading">{title}</span>
                  <span className="block text-caption text-muted">
                    {parent ?? SEARCH_COPY.serviceLabel}
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-icon-muted" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p role="status" className="text-center text-label">
          {results.length === 0 && <span className="block px-4 py-5">{SEARCH_COPY.empty}</span>}
        </p>
      </div>
    </div>
  );
}
