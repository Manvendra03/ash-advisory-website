import type { PostalAddress } from "@/types";

/** Removes the [SQUARE BRACKETS] that mark placeholders, for use inside URLs. */
export function stripPlaceholderBrackets(value: string): string {
  return value.replace(/[[\]]/g, "");
}

export function formatPhoneHref(phoneNumber: string): string {
  return `tel:${phoneNumber.replace(/[^\d+]/g, "")}`;
}

export function toWhatsappNumber(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, "");
}

export function digitsOnly(value: string, maxLength: number): string {
  return value.replace(/\D/g, "").slice(0, maxLength);
}

/** Turns a title into an element id, e.g. "GSTR 9/9C Filing" becomes "gstr-9-9c-filing". */
export function toAnchorId(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatAddress({
  street,
  locality,
  district,
  region,
  postalCode,
}: PostalAddress): string {
  const parts = [street, locality, district && `Dist. ${district}`, region, "India"];
  const line = parts.filter(Boolean).join(", ");
  return postalCode ? `${line} – ${postalCode}` : line;
}
