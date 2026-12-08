import { AtSign, Clock, MapPin, Phone } from "lucide-react";

import { CONTACT_INFO } from "@/constants/contact";
import { CONTACT_PAGE } from "@/constants/pages";
import { formatAddress } from "@/lib/format";

const ROWS = [
  {
    icon: AtSign,
    title: CONTACT_PAGE.info.email,
    value: CONTACT_INFO.email,
    href: CONTACT_INFO.emailHref,
  },
  {
    icon: Phone,
    title: CONTACT_PAGE.info.phone,
    value: CONTACT_INFO.phoneDisplay,
    href: CONTACT_INFO.phoneHref,
  },
  {
    icon: MapPin,
    title: CONTACT_PAGE.info.address,
    value: CONTACT_INFO.addresses.map((address) => (
      <span key={address.street} className="block not-first:mt-2">
        {formatAddress(address)}
      </span>
    )),
  },
  { icon: Clock, title: CONTACT_PAGE.info.hours, value: CONTACT_INFO.officeHours },
];

export function ContactInfoCard() {
  return (
    <div className="relative flex h-full flex-col gap-8.5 overflow-hidden rounded-panel bg-info-card px-7 py-11 after:absolute after:-right-12.5 after:-bottom-12.5 after:size-47.5 after:rounded-full after:bg-accent md:px-12.5 md:py-15 lg:min-h-140">
      <h1 className="relative z-10 text-h2 font-bold tracking-title text-white">
        {CONTACT_PAGE.infoTitle}
      </h1>
      <div className="my-auto flex flex-col gap-8.5">
        {ROWS.map(({ icon: Icon, title, value, href }) => (
          <div key={title} className="relative z-10 flex items-start gap-5.5">
            <span className="grid size-15.5 shrink-0 place-items-center rounded-full bg-white text-primary">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="mb-0.5 text-title-sm text-white">{title}</h2>
              <p className="text-ui leading-copy wrap-anywhere text-on-dark">
                {href ? (
                  <a href={href} className="transition-colors hover:text-accent">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
