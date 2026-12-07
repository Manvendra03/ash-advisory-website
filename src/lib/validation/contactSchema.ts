import { z } from "zod";

import { FORM_MESSAGES, FORM_RULES } from "@/constants/form";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(FORM_RULES.nameMinLength, FORM_MESSAGES.name)
    .max(FORM_RULES.shortTextMaxLength, FORM_MESSAGES.tooLong),
  phone: z.string().trim().regex(FORM_RULES.phonePattern, FORM_MESSAGES.phone),
  callTime: z.string(),
  service: z.string(),
  // Optional. The cap only guards the API; the textarea stops typing at the same length.
  message: z.string().trim().max(FORM_RULES.messageMaxLength),
  /** Honeypot: hidden from people, so any value indicates a bot. */
  website: z.string(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const CONTACT_DEFAULT_VALUES: ContactFormValues = {
  name: "",
  phone: "",
  callTime: "",
  service: "",
  message: "",
  website: "",
};
