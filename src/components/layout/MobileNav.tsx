"use client";

import { Phone, X } from "lucide-react";
import { useRef, useState } from "react";

import { MobileNavItem } from "@/components/layout/MobileNavItem";
import { Button } from "@/components/ui/Button";
import { HEADER_CTA, MAIN_NAV } from "@/constants/navigation";
import { UI_LABELS } from "@/constants/ui";
import { useDialogBehaviour } from "@/hooks/useDialogBehaviour";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { isNavItemActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileNav({ isOpen, pathname, onClose }: MobileNavProps) {
  const [expandedLabel, setExpandedLabel] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(isOpen);
  useDialogBehaviour(drawerRef, isOpen, onClose);

  return (
    <div className="lg:hidden">
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-50 bg-surface-dark/50 transition-all",
          isOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={UI_LABELS.mobileNavigation}
        inert={!isOpen}
        className={cn(
          "fixed top-0 right-0 z-50 h-dvh w-43/50 max-w-drawer overflow-y-auto bg-white pt-22.5 pb-7.5 duration-350 motion-reduce:transition-none",
          // Visibility is only transitioned on close, so the drawer is focusable as soon as it opens.
          isOpen
            ? "visible translate-x-0 shadow-drawer transition-transform"
            : "invisible translate-x-full transition-all",
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={UI_LABELS.closeMenu}
          className="absolute top-6 right-6 p-1 text-heading"
        >
          <X className="size-7" aria-hidden="true" />
        </button>
        <nav aria-label={UI_LABELS.mainNavigation}>
          <ul>
            {MAIN_NAV.map((item) => (
              <MobileNavItem
                key={item.label}
                item={item}
                pathname={pathname}
                isActive={isNavItemActive(item, pathname)}
                isExpanded={expandedLabel === item.label}
                onToggle={() =>
                  setExpandedLabel((label) => (label === item.label ? null : item.label))
                }
                onNavigate={onClose}
              />
            ))}
          </ul>
        </nav>
        <div className="px-7 py-6">
          <Button
            href={HEADER_CTA.href}
            onClick={onClose}
            variant="accent"
            size="nav"
            className="w-full rounded-pill py-2.5"
          >
            <Phone className="size-5 fill-current" aria-hidden="true" />
            {HEADER_CTA.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
