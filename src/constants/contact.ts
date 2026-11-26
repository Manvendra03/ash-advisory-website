import { formatPhoneHref, stripPlaceholderBrackets, toWhatsappNumber } from "@/lib/format";
import type { ContactInfo } from "@/types";

/* ---------- [REPLACE] edit these values ---------- */
/** Full international number. Drives the phone link and the WhatsApp link. */
const PHONE_NUMBER = "+910000000000"; // [YOUR NUMBER]
/** Set only if WhatsApp uses a different number from the phone line. */
const WHATSAPP_NUMBER = PHONE_NUMBER;
const PHONE_DISPLAY = "[YOUR PHONE]";
const EMAIL = "[info@ashtadvisory.in]";
const CAREERS_EMAIL = "[careers@ashtadvisory.in]";
const ADDRESS = "[YOUR ADDRESS]";
const OFFICE_HOURS = "[Mon – Sat, 10:00 AM – 6:30 PM]";
const MAP_QUERY = "YOUR OFFICE ADDRESS, India"; // [REPLACE] with your office address
/* ------------------------------------------------- */

export const CONTACT_INFO: ContactInfo = {
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: formatPhoneHref(PHONE_NUMBER),
  email: EMAIL,
  emailHref: `mailto:${stripPlaceholderBrackets(EMAIL)}`,
  careersEmail: CAREERS_EMAIL,
  careersEmailHref: `mailto:${stripPlaceholderBrackets(CAREERS_EMAIL)}`,
  address: ADDRESS,
  officeHours: OFFICE_HOURS,
  whatsappNumber: toWhatsappNumber(WHATSAPP_NUMBER),
  whatsappHref: `https://wa.me/${toWhatsappNumber(WHATSAPP_NUMBER)}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`,
  // Add { label, href } entries to show social links in the footer.
  socialLinks: [],
};
