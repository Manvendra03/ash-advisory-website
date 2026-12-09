import { CalendarDays, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { CONTACT_INFO } from "@/constants/contact";
import { FOOTER_CONTENT } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { SERVICES } from "@/constants/services";
import { DISCLAIMER, SITE_CONFIG } from "@/constants/site";
import { formatAddress } from "@/lib/format";

const TITLE_CLASSES =
  "self-center text-caption font-semibold tracking-footer text-heading uppercase lg:text-center";

// On large screens every column shares the same two rows (heading, content).
const COLUMN_CLASSES =
  "grid content-start gap-y-6 lg:row-span-2 lg:grid-rows-subgrid lg:gap-y-8";

export function Footer() {
  const contactLinks = [
    { label: CONTACT_INFO.phoneDisplay, href: CONTACT_INFO.phoneHref, Icon: Phone },
    { label: CONTACT_INFO.email, href: CONTACT_INFO.emailHref, Icon: Mail },
    ...CONTACT_INFO.socialLinks.map((link) => ({ ...link, Icon: undefined as LucideIcon | undefined })),
  ];

  return (
    <footer className="border-t-5 border-accent bg-white pt-22.5">
      <Container className="grid gap-15 pb-15 lg:grid-cols-[repeat(3,auto)] lg:justify-between lg:gap-x-10 lg:gap-y-0">
        <div className={COLUMN_CLASSES}>
          <div className="self-center lg:justify-self-center">
            <Logo />
          </div>
          <p className="max-w-about text-small">{SITE_CONFIG.description}</p>
        </div>
        <div className={COLUMN_CLASSES}>
          <h2 className={TITLE_CLASSES}>{FOOTER_CONTENT.servicesTitle}</h2>
          <ul className="grid grid-flow-col grid-cols-2 grid-rows-[repeat(5,auto)] gap-x-6 gap-y-2.5 self-start text-small">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={ROUTES.serviceDetail(service.slug)}
                  className="transition-colors hover:text-primary"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className={COLUMN_CLASSES}>
          <h2 className={TITLE_CLASSES}>{FOOTER_CONTENT.contactTitle}</h2>
          <address className="max-w-about space-y-2.5 self-start text-small not-italic">
            {CONTACT_INFO.addresses.map((address) => (
              <p key={address.street} className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{formatAddress(address)}</span>
              </p>
            ))}
            <p className="flex items-start gap-2">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{CONTACT_INFO.officeHours}</span>
            </p>
            {contactLinks.map(({ Icon, ...link }) => (
              <a
                key={link.href}
                href={link.href}
                className="flex items-start gap-2 font-medium wrap-anywhere text-heading transition-colors hover:text-primary"
              >
                {Icon ? (
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                ) : null}
                <span>{link.label}</span>
              </a>
            ))}
          </address>
        </div>
      </Container>
      <Container>
        <p className="pb-7 text-caption">{DISCLAIMER}</p>
      </Container>
      {/* Extra bottom space keeps this row clear of the floating buttons. */}
      <div className="border-t border-line pt-6 pb-22 2xl:pb-6">
        <Container className="flex flex-wrap justify-between gap-3 text-caption">
          <p>
            Designed &amp; Engineered by{" "}
            <a
              href="https://www.tricortexsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-heading transition-colors hover:text-primary"
            >
              Tricortex Solutions
            </a>
          </p>
          <p>{SITE_CONFIG.copyright}</p>
        </Container>
      </div>
    </footer>
  );
}
