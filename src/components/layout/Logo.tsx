import Image from "next/image";
import Link from "next/link";

import { LogoMark } from "@/components/icons/LogoMark";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";

export function Logo() {
  return (
    <Link href={ROUTES.HOME} className="flex items-center gap-3 md:gap-4">
      {SITE_CONFIG.logoPath ? (
        <Image src={SITE_CONFIG.logoPath} alt="" width={62} height={62} priority />
      ) : (
        <LogoMark caption={SITE_CONFIG.monogramCaption} className="size-13 shrink-0 md:size-15.5" />
      )}
      <span>
        <span className="block text-regular leading-heading font-semibold tracking-label text-heading uppercase md:text-title">
          {SITE_CONFIG.name}
        </span>
        <span className="block text-caption md:text-label">{SITE_CONFIG.tagline}</span>
      </span>
    </Link>
  );
}
