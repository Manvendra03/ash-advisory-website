import { CONTACT_INFO } from "@/constants/contact";
import { SITE_CONFIG } from "@/constants/site";
import { UI_LABELS } from "@/constants/ui";

export function MapEmbed() {
  return (
    <div className="mt-10 overflow-hidden rounded-panel border border-line">
      <iframe
        title={`${SITE_CONFIG.name} ${UI_LABELS.mapTitle}`}
        src={CONTACT_INFO.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-115 w-full border-0"
      />
    </div>
  );
}
