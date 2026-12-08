"use client";

import { Menu, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { DesktopNav } from "@/components/layout/DesktopNav";
import { Logo } from "@/components/layout/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchBar } from "@/components/layout/SearchBar";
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
        {/* Phones: logo and menu on the first row, search on its own row below. */}
        <Container className="flex h-header-sm max-w-[94rem] flex-wrap content-start items-center justify-between gap-x-4 md:h-header md:flex-nowrap md:content-center md:gap-x-6">
          <div className="flex h-18 shrink-0 items-center md:h-auto">
            <Logo compact />
          </div>
          <SearchBar className="order-last h-14 basis-full md:order-none md:ml-auto md:h-auto md:max-w-96 md:min-w-0 md:flex-1 md:basis-0" />
          <DesktopNav pathname={pathname} />
          <Button
            href={HEADER_CTA.href}
            variant="accent"
            size="nav"
            className="hidden h-11 rounded-pill px-6 py-0 text-small lg:inline-flex"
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
