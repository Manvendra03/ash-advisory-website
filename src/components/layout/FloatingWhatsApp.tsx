import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { CONTACT_INFO } from "@/constants/contact";
import { UI_LABELS } from "@/constants/ui";

export function FloatingWhatsApp() {
  return (
    <a
      href={CONTACT_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={UI_LABELS.whatsapp}
      className="fixed bottom-5.5 left-5.5 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-whatsapp transition-transform hover:scale-108"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
