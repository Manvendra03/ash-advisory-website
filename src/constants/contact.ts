import { formatPhoneHref, stripPlaceholderBrackets, toWhatsappNumber } from "@/lib/format";
import type { ContactInfo } from "@/types";

/* ---------- [REPLACE] edit these values ---------- */
/** Full international number. Drives the phone link and the WhatsApp link. */
const PHONE_NUMBER = "+9174151 02114"; // [YOUR NUMBER]
/** Set only if WhatsApp uses a different number from the phone line. */
const WHATSAPP_NUMBER = PHONE_NUMBER;
/** Pre-filled in the WhatsApp text box; the visitor can edit it before sending. */
const WHATSAPP_MESSAGE = "Hello Asht Advisory, I would like to know more about your services.";
const PHONE_DISPLAY = "[YOUR PHONE]";
const EMAIL = "[info@ashtadvisory.in]";
const ADDRESS = "[YOUR ADDRESS]";
const OFFICE_HOURS = "[Mon – Sat, 10:00 AM – 6:30 PM]";
const MAP_QUERY = "YOUR OFFICE ADDRESS, India"; // [REPLACE] with your office address
/* ------------------------------------------------- */

export const CONTACT_INFO: ContactInfo = {
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: formatPhoneHref(PHONE_NUMBER),
  email: EMAIL,
  emailHref: `mailto:${stripPlaceholderBrackets(EMAIL)}`,
  address: ADDRESS,
  officeHours: OFFICE_HOURS,
  whatsappNumber: toWhatsappNumber(WHATSAPP_NUMBER),
  whatsappHref: `https://wa.me/${toWhatsappNumber(WHATSAPP_NUMBER)}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`,
  // Add { label, href } entries to show social links in the footer.
  socialLinks: [],
};
