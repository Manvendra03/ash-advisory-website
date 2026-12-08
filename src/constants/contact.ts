import { formatPhoneHref, stripPlaceholderBrackets, toWhatsappNumber } from "@/lib/format";
import type { ContactInfo } from "@/types";

/* ---------- [REPLACE] edit these values ---------- */
/** Full international number. Drives the phone link and the WhatsApp link. */
const PHONE_NUMBER = "+917415102114";
/** Set only if WhatsApp uses a different number from the phone line. */
const WHATSAPP_NUMBER = PHONE_NUMBER;
/** Pre-filled in the WhatsApp text box; the visitor can edit it before sending. */
const WHATSAPP_MESSAGE = "Hello Asht Advisory, I would like to know more about your services.";
const PHONE_DISPLAY = "+91 74151 02114";
const EMAIL = "ashtadvisory@gmail.com";
const ADDRESSES: ContactInfo["addresses"] = [
  { street: "Geeta Bhawan", locality: "Indore", region: "Madhya Pradesh" },
  {
    street: "Ward No. 6, Motinagar",
    locality: "Dharampuri",
    district: "Dhar",
    region: "Madhya Pradesh",
    postalCode: "454449",
  },
];
const OFFICE_HOURS = "Mon – Sat, 10:00 AM – 6:30 PM";
/* ------------------------------------------------- */

export const CONTACT_INFO: ContactInfo = {
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: formatPhoneHref(PHONE_NUMBER),
  email: EMAIL,
  emailHref: `mailto:${stripPlaceholderBrackets(EMAIL)}`,
  addresses: ADDRESSES,
  officeHours: OFFICE_HOURS,
  whatsappNumber: toWhatsappNumber(WHATSAPP_NUMBER),
  whatsappHref: `https://wa.me/${toWhatsappNumber(WHATSAPP_NUMBER)}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  // Add { label, href } entries to show social links in the footer.
  socialLinks: [],
};
