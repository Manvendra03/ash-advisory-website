import { IconBadge } from "@/components/ui/IconBadge";
import type { FeatureItem } from "@/types";

export function ValueItem({ icon, title, description }: FeatureItem) {
  return (
    <li className="flex gap-3.5">
      <IconBadge icon={icon} size="md" />
      <div>
        <h3 className="text-ui">{title}</h3>
        <p className="text-meta leading-copy">{description}</p>
      </div>
    </li>
  );
}
