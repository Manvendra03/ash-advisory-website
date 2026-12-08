import { z } from "zod";

import { FORM_MESSAGES, FORM_RULES } from "@/constants/form";

export const callbackSchema = z.object({
  name: z
    .string()
    .trim()
    .min(FORM_RULES.nameMinLength, FORM_MESSAGES.name)
    .max(FORM_RULES.shortTextMaxLength, FORM_MESSAGES.tooLong),
  phone: z.string().trim().regex(FORM_RULES.phonePattern, FORM_MESSAGES.phone),
  /** Honeypot: hidden from people, so any value indicates a bot. */
  website: z.string().optional(),
});

export type CallbackValues = z.infer<typeof callbackSchema>;
