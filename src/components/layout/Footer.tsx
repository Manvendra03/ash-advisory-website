import Link from "next/link";

import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { CONTACT_INFO } from "@/constants/contact";
import { FOOTER_LINKS } from "@/constants/navigation";
import { FOOTER_CONTENT } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import { SERVICES } from "@/constants/services";
import { DISCLAIMER, SITE_CONFIG } from "@/constants/site";
import { UI_LABELS } from "@/constants/ui";

const TITLE_CLASSES =
  "mt-1.5 mb-5 text-caption font-semibold tracking-footer text-heading uppercase";

export function Footer() {
  const contactLinks = [
    { label: CONTACT_INFO.phoneDisplay, href: CONTACT_INFO.phoneHref },
    { label: CONTACT_INFO.email, href: CONTACT_INFO.emailHref },
    ...CONTACT_INFO.socialLinks,
  ];

  return (
    <footer className="border-t-5 border-accent bg-white pt-22.5">
      <Container className="grid gap-15 pb-15 md:grid-cols-2 lg:flex lg:justify-between lg:gap-10">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-6.5 max-w-about text-small">{SITE_CONFIG.description}</p>
        </div>
        <div className="md:col-span-2">
          <h2 className={`${TITLE_CLASSES} text-center`}>{FOOTER_CONTENT.servicesTitle}</h2>
          <ul className="grid grid-flow-col grid-cols-2 grid-rows-[repeat(5,auto)] gap-x-6 gap-y-2.5 pb-3.5 text-small">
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
        <div>
          <h2 className={TITLE_CLASSES}>{FOOTER_CONTENT.contactTitle}</h2>
          <address className="space-y-2.5 pb-3.5 text-small not-italic">
            <p>{CONTACT_INFO.address}</p>
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block font-medium wrap-anywhere text-heading transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </address>
        </div>
      </Container>
      <Container>
        <p className="pb-7 text-caption">{DISCLAIMER}</p>
      </Container>
      <div className="border-t border-line py-6">
        <Container className="flex flex-wrap justify-between gap-3 text-caption">
          <p>{SITE_CONFIG.copyright}</p>
          <nav aria-label={UI_LABELS.footerNavigation}>
            <ul className="flex">
              {FOOTER_LINKS.map((link) => (
                <li
                  key={link.href}
                  className="not-first:before:mx-2 not-first:before:content-['·']"
                >
                  <Link href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
