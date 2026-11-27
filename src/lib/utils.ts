import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

export { digitsOnly, formatPhoneHref, padNumber, stripPlaceholderBrackets } from "./format";

// Teaches tailwind-merge the custom tokens in theme.css, so that for example
// `text-ui` (size) and `text-white` (colour) are not treated as conflicting.
const twMerge = extendTailwindMerge({
  extend: {
    // `border-hairline` is a width; without this it is dropped as a clashing border colour.
    classGroups: { "border-w": [{ border: ["hairline"] }] },
    theme: {
      text: [
        "display",
        "h1",
        "h2",
        "lead",
        "lead-banner",
        "phone",
        "stat",
        "numeral",
        "numeral-lg",
        "caption",
        "small",
        "meta",
        "label",
        "copy",
        "regular",
        "copy-lg",
        "ui",
        "title-sm",
        "title",
        "title-md",
        "title-lg",
        "title-xl",
        "monogram",
      ],
      radius: [
        "btn",
        "item",
        "icon",
        "icon-md",
        "input",
        "menu",
        "badge",
        "badge-lg",
        "card",
        "panel",
        "hero",
        "pill",
      ],
      shadow: [
        "card-hover",
        "tile-hover",
        "row-hover",
        "dropdown",
        "drawer",
        "form",
        "btn-primary",
        "chip-active",
        "whatsapp",
        "to-top",
        "avatar",
      ],
      spacing: ["section", "section-sm", "header", "header-sm", "hero-photo"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function subSectionId(index: number): string {
  return `sub-service-${index + 1}`;
}
