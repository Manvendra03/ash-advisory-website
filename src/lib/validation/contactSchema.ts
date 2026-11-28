import { z } from "zod";

import { CALL_TIME_OPTIONS, FORM_MESSAGES, FORM_RULES, SERVICE_OPTIONS } from "@/constants/form";
import type { SelectOption } from "@/types";

const selectValue = (options: readonly SelectOption[], message: string) =>
  z.string().refine((value) => options.some((option) => option.value === value), message);

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(FORM_RULES.nameMinLength, FORM_MESSAGES.name)
    .max(FORM_RULES.shortTextMaxLength, FORM_MESSAGES.tooLong),
  phone: z.string().trim().regex(FORM_RULES.phonePattern, FORM_MESSAGES.phone),
  callTime: selectValue(CALL_TIME_OPTIONS, FORM_MESSAGES.callTime),
  service: selectValue(SERVICE_OPTIONS, FORM_MESSAGES.service),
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
  phone: "",
  callTime: "",
  service: "",
  message: "",
  website: "",
};
