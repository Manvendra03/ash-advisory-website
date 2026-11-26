import type { SelectOption } from "@/types";

import { SERVICES } from "./services";

export const OTHER_SERVICE_VALUE = "other-enquiry";

export const SERVICE_OPTIONS: readonly SelectOption[] = [
  ...SERVICES.map((service) => ({ value: service.slug, label: service.name })),
  { value: OTHER_SERVICE_VALUE, label: "Other" },
];

export const FORM_FIELDS = {
  name: { label: "Full name", placeholder: "Name *" },
  email: { label: "Email address", placeholder: "E-Mail *" },
  phone: { label: "Phone number", placeholder: "Phone Number *" },
  service: { label: "Service required", placeholder: "Service Required *" },
  company: { label: "Company name", placeholder: "Company Name" },
  subject: { label: "Subject", placeholder: "Subject" },
  message: { label: "Message", placeholder: "Your Message Here *" },
  website: { label: "Leave this field empty", placeholder: "" },
} as const;

export const FORM_RULES = {
  nameMinLength: 2,
  phoneLength: 10,
  phonePattern: /^[6-9]\d{9}$/,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  messageMinLength: 10,
  shortTextMaxLength: 150,
  messageMaxLength: 5000,
} as const;

export const FORM_MESSAGES = {
  name: "Please enter your full name.",
  email: "Please enter a valid email address.",
  phone: "Please enter a valid 10-digit mobile number.",
  service: "Please select a service.",
  message: `Please enter a message (at least ${FORM_RULES.messageMinLength} characters).`,
  tooLong: "This entry is too long.",
  successTitle: "Thank you!",
  success: "Your message has been received. Our team will get back to you shortly.",
  failure: "Sorry, your message could not be sent. Please try again, or email or call us.",
  submit: "Submit Now",
  submitting: "Sending…",
} as const;

export const SUCCESS_BANNER_DURATION_MS = 8000;
