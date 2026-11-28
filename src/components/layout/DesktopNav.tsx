import Link from "next/link";

import { NavDropdown } from "@/components/layout/NavDropdown";
import { MAIN_NAV } from "@/constants/navigation";
import { UI_LABELS } from "@/constants/ui";
import { isNavItemActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label={UI_LABELS.mainNavigation}
      className="ml-auto hidden whitespace-nowrap lg:block"
    >
      <ul className="flex items-center gap-1.5">
        {MAIN_NAV.map((item) => {
          const isActive = isNavItemActive(item, pathname);

          return item.children ? (
            <NavDropdown key={item.label} item={item} pathname={pathname} isActive={isActive} />
          ) : (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block px-4 py-8.5 text-ui font-medium transition-colors hover:text-primary",
                  isActive ? "text-primary" : "text-heading",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
