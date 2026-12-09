import { ArrowDownRight } from "lucide-react";

import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BREADCRUMB_LABELS, SERVICE_DETAIL, SERVICES_PAGE } from "@/constants/pages";
import { ROUTES } from "@/constants/routes";
import type { Service } from "@/types";

/** Services page hero: title and service list on the left, enquiry form on the right. */
export function ServicesBanner({ services }: { services: readonly Service[] }) {
  return (
    <div className="relative overflow-hidden border-b-9 border-accent bg-service-banner py-12 text-white before:pointer-events-none before:absolute before:-top-20 before:-right-65 before:size-270 before:rounded-full before:border-130 before:border-white/5">
      <Container className="relative z-10 grid gap-12 lg:grid-cols-banner lg:gap-16 xl:gap-28">
        <div className="flex min-w-0 flex-col lg:h-152">
          <Breadcrumbs
            tone="dark"
            className="mb-8"
            items={[
              { label: BREADCRUMB_LABELS.home, href: ROUTES.HOME },
              { label: BREADCRUMB_LABELS.services },
            ]}
          />
          <Eyebrow tone="gold">{SERVICES_PAGE.banner.eyebrow}</Eyebrow>
          <h1 className="mb-4 text-hero font-bold tracking-title text-white">
            {SERVICES_PAGE.banner.title}
          </h1>
          <p className="text-lead-banner font-light text-on-dark-lead">
            {SERVICES_PAGE.banner.lead}
          </p>

          <nav
            aria-labelledby="services-jump-title"
            className="mt-6 flex min-h-0 flex-1 flex-col border-t border-white/10 pt-5"
          >
            <p id="services-jump-title" className="mb-3 text-label font-semibold tracking-label">
              {SERVICES_PAGE.jumpNavLabel}
            </p>
            <ul className="grid min-h-0 content-start gap-2 sm:grid-cols-2 lg:overflow-y-auto lg:pr-3 lg:[&::-webkit-scrollbar]:w-1.5 lg:[&::-webkit-scrollbar-thumb]:rounded-full lg:[&::-webkit-scrollbar-thumb]:bg-white/30 lg:[&::-webkit-scrollbar-track]:rounded-full lg:[&::-webkit-scrollbar-track]:bg-white/5">
              {services.map(({ slug, name }) => (
                <li key={slug}>
                  <a
                    href={`#${slug}`}
                    className="group flex h-full items-center justify-between gap-3 rounded-input border border-white bg-white px-4 py-2 text-small font-medium text-heading transition-colors hover:border-accent hover:bg-primary-soft"
                  >
                    {name}
                    <ArrowDownRight
                      className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex min-w-0 flex-col justify-center rounded-panel border-t-4 border-accent bg-white px-6 py-7 text-body shadow-dropdown md:px-8">
          <h2 className="text-title-lg">{SERVICE_DETAIL.form.title}</h2>
          <p className="mt-1 mb-5 text-small">{SERVICE_DETAIL.form.text}</p>
          <ContactForm compact />
        </div>
      </Container>
    </div>
  );
}
