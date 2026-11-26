"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE_SELECTOR = "a[href], button:not(:disabled)";

/**
 * Keyboard behaviour for a modal drawer: focuses it on open, traps Tab, closes on Escape,
 * and closes if the viewport grows to the desktop breakpoint.
 */
export function useDialogBehaviour(
  ref: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onClose: () => void,
) {
  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen || !dialog) return;

    dialog.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") return onClose();
      if (event.key !== "Tab") return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => getComputedStyle(element).visibility !== "hidden",
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const edge = event.shiftKey ? first : last;

      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };

    const breakpoint = getComputedStyle(document.documentElement).getPropertyValue(
      "--breakpoint-lg",
    );
    const desktopQuery = window.matchMedia(`(min-width: ${breakpoint.trim()})`);
    const handleResize = () => {
      if (desktopQuery.matches) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleResize);
    };
  }, [ref, isOpen, onClose]);
}
