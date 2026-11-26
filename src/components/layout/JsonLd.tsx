import { CONTACT_INFO } from "@/constants/contact";
import { SERVICES } from "@/constants/services";
import { SEO_CONFIG } from "@/constants/seo";
import { SITE_CONFIG } from "@/constants/site";
import { BASE_URL } from "@/lib/seo";
import { stripPlaceholderBrackets } from "@/lib/utils";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.brandText,
    description: SEO_CONFIG.description,
    url: BASE_URL,
    telephone: CONTACT_INFO.phoneHref.replace("tel:", ""),
    email: stripPlaceholderBrackets(CONTACT_INFO.email),
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT_INFO.address,
      addressLocality: SITE_CONFIG.city,
      addressCountry: "IN",
    },
    knowsAbout: SERVICES.map((service) => service.name),
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" prevents any value from closing the script element early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
