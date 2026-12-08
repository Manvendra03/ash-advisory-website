import Image from "next/image";
import Link from "next/link";

import { LogoMark } from "@/components/icons/LogoMark";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { cn } from "@/lib/utils";

/** `compact` is the shorter header version, sized to line up with the search bar and buttons. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href={ROUTES.HOME} className="flex items-center gap-3 md:gap-4">
      {SITE_CONFIG.logoPath ? (
        <Image src={SITE_CONFIG.logoPath} alt="" width={62} height={62} priority />
      ) : (
        <LogoMark
          caption={SITE_CONFIG.monogramCaption}
          // The shifted viewBox centres the artwork, which sits low in its square.
          viewBox={compact ? "0 4.5 62 62" : undefined}
          className={cn("shrink-0", compact ? "size-12 md:size-13" : "size-13 md:size-15.5")}
        />
      )}
      <span>
        <span
          className={cn(
            "block text-regular leading-heading font-semibold tracking-label text-heading uppercase",
            compact ? "md:text-title-sm" : "md:text-title",
          )}
        >
          {SITE_CONFIG.name}
        </span>
        <span className={cn("block text-caption", compact ? "leading-copy" : "md:text-label")}>
          {SITE_CONFIG.tagline}
        </span>
      </span>
    </Link>
  );
}
