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

const TITLE_CLASSES = "mt-1.5 mb-6 text-label font-semibold tracking-footer text-heading uppercase";

export function Footer() {
  const contactLinks = [
    { label: CONTACT_INFO.phoneDisplay, href: CONTACT_INFO.phoneHref },
    { label: CONTACT_INFO.email, href: CONTACT_INFO.emailHref },
    ...CONTACT_INFO.socialLinks,
  ];

  return (
    <footer className="border-t-5 border-accent bg-white pt-22.5">
      <Container className="grid gap-15 pb-15 md:grid-cols-2 lg:grid-cols-footer">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-6.5 max-w-about text-copy-lg">{SITE_CONFIG.description}</p>
        </div>
        <div>
          <h2 className={TITLE_CLASSES}>{FOOTER_CONTENT.servicesTitle}</h2>
          <ul className="space-y-3.5 pb-3.5 text-copy-lg">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={ROUTES.serviceDetail(service.slug)}
                  className="transition-colors hover:text-primary"
                >
                  {service.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={TITLE_CLASSES}>{FOOTER_CONTENT.contactTitle}</h2>
          <address className="space-y-3.5 pb-3.5 text-copy-lg not-italic">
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
        <p className="pb-7 text-meta">{DISCLAIMER}</p>
      </Container>
      <div className="border-t border-line py-6">
        <Container className="flex flex-wrap justify-between gap-3 text-copy">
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
