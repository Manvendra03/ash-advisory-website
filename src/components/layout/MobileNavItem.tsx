"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId } from "react";

import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

const ROW_CLASSES =
  "flex w-full items-center justify-between border-b border-line px-7 py-3.5 text-ui font-medium transition-colors hover:text-primary";

interface MobileNavItemProps {
  item: NavItem;
  pathname: string;
  isActive: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

export function MobileNavItem({
  item,
  pathname,
  isActive,
  isExpanded,
  onToggle,
  onNavigate,
}: MobileNavItemProps) {
  const panelId = useId();
  const rowClasses = cn(ROW_CLASSES, isActive ? "text-primary" : "text-heading");

  if (!item.children) {
    return (
      <li>
        <Link href={item.href} onClick={onNavigate} className={rowClasses}>
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        className={rowClasses}
      >
        {item.label}
        <ChevronDown
          className={cn("size-4 transition-transform", isExpanded && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <ul
        id={panelId}
        className={cn(
          "overflow-hidden bg-bg-soft px-2.5 transition-all",
          isExpanded ? "visible max-h-130 py-2" : "invisible max-h-0",
        )}
      >
        {item.children.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              onClick={onNavigate}
              aria-current={pathname === child.href ? "page" : undefined}
              className="block rounded-item px-4 py-2.5 text-label text-heading hover:text-primary aria-[current=page]:text-primary"
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
