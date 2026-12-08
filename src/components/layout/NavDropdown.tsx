"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";

import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

interface NavDropdownProps {
  item: NavItem;
  pathname: string;
  isActive: boolean;
}

export function NavDropdown({ item, pathname, isActive }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  // A keyboard "click" (detail 0) toggles; a pointer click keeps the hovered menu open.
  const handleToggle = (event: MouseEvent) => setIsOpen((open) => (event.detail ? true : !open));

  const handleBlur = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key !== "Escape") return;
    setIsOpen(false);
    event.currentTarget.querySelector("button")?.focus();
  };

  return (
    <li
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={handleToggle}
        className={cn(
          "flex items-center gap-1.5 px-4 py-8.5 text-label font-medium transition-colors hover:text-primary",
          isActive ? "text-primary" : "text-heading",
        )}
      >
        {item.label}
        <ChevronDown
          className={cn("size-4 transition-transform", isOpen && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <ul
        id={menuId}
        className={cn(
          "absolute top-full left-0 -mt-3.5 min-w-65 rounded-menu border border-line bg-white p-2.5 shadow-dropdown transition-all",
          isOpen ? "visible opacity-100" : "invisible translate-y-2 opacity-0",
        )}
      >
        {item.children?.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              onClick={() => setIsOpen(false)}
              aria-current={pathname === child.href ? "page" : undefined}
              className="block rounded-item px-4 py-2.5 text-small text-heading transition-colors hover:bg-bg-soft hover:text-primary aria-[current=page]:bg-bg-soft aria-[current=page]:text-primary"
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
