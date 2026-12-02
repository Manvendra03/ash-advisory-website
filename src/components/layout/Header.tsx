"use client";

import { Menu, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { DesktopNav } from "@/components/layout/DesktopNav";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HEADER_CTA } from "@/constants/navigation";
import { UI_LABELS } from "@/constants/ui";

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the drawer on route change (state adjusted during render, no extra effect pass).
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsMenuOpen(false);
  }

  const handleClose = useCallback(() => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <Container className="flex h-header-sm items-center justify-between gap-6 md:h-header">
          <Logo />
          <DesktopNav pathname={pathname} />
          <Button
            href={HEADER_CTA.href}
            variant="accent"
            size="nav"
            className="hidden rounded-pill px-6 py-2.5 lg:inline-flex"
          >
            <Phone className="size-5 fill-current" aria-hidden="true" />
            {HEADER_CTA.label}
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label={UI_LABELS.openMenu}
            aria-expanded={isMenuOpen}
            className="p-1 text-heading lg:hidden"
          >
            <Menu className="size-8" aria-hidden="true" />
          </button>
        </Container>
      </header>
      <MobileNav isOpen={isMenuOpen} pathname={pathname} onClose={handleClose} />
    </>
  );
}
