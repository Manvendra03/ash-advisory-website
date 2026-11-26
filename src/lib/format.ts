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

export function padNumber(value: number): string {
  return String(value).padStart(2, "0");
}

export function digitsOnly(value: string, maxLength: number): string {
  return value.replace(/\D/g, "").slice(0, maxLength);
}
