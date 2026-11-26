import { z } from "zod";

import { FORM_MESSAGES, FORM_RULES, SERVICE_OPTIONS } from "@/constants/form";

const optionalText = z.string().trim().max(FORM_RULES.shortTextMaxLength, FORM_MESSAGES.tooLong);

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(FORM_RULES.nameMinLength, FORM_MESSAGES.name)
    .max(FORM_RULES.shortTextMaxLength, FORM_MESSAGES.tooLong),
  email: z
    .string()
    .trim()
    .max(FORM_RULES.shortTextMaxLength, FORM_MESSAGES.tooLong)
    .regex(FORM_RULES.emailPattern, FORM_MESSAGES.email),
  phone: z.string().trim().regex(FORM_RULES.phonePattern, FORM_MESSAGES.phone),
  service: z
    .string()
    .refine(
      (value) => SERVICE_OPTIONS.some((option) => option.value === value),
      FORM_MESSAGES.service,
    ),
  company: optionalText,
  subject: optionalText,
  message: z
    .string()
    .trim()
    .min(FORM_RULES.messageMinLength, FORM_MESSAGES.message)
    .max(FORM_RULES.messageMaxLength, FORM_MESSAGES.tooLong),
  /** Honeypot: hidden from people, so any value indicates a bot. */
  website: z.string(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const CONTACT_DEFAULT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  company: "",
  subject: "",
  message: "",
  website: "",
};
