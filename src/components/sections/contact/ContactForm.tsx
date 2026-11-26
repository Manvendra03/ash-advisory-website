"use client";

import type { ChangeEvent } from "react";
import { useWatch } from "react-hook-form";

import { FormStatusBanner } from "@/components/sections/contact/FormStatusBanner";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { FORM_FIELDS, FORM_MESSAGES, FORM_RULES, SERVICE_OPTIONS } from "@/constants/form";
import { useContactForm } from "@/hooks/useContactForm";
import { cn, digitsOnly } from "@/lib/utils";
import type { ContactFormValues } from "@/lib/validation/contactSchema";

export function ContactForm() {
  const { form, status, handleSubmit } = useContactForm();
  const { errors, isSubmitting } = form.formState;
  const selectedService = useWatch({ control: form.control, name: "service" });

  const fieldProps = (name: keyof ContactFormValues) => ({
    id: `contact-${name}`,
    label: FORM_FIELDS[name].label,
    error: errors[name]?.message,
    ...form.register(name),
  });

  // Called in field order: react-hook-form focuses the first invalid field by registration order.
  const phoneFieldProps = () => {
    const props = fieldProps("phone");
    return {
      ...props,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        event.target.value = digitsOnly(event.target.value, FORM_RULES.phoneLength);
        void props.onChange(event);
      },
    };
  };

  return (
    <>
      <FormStatusBanner status={status} />
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            {...fieldProps("name")}
            placeholder={FORM_FIELDS.name.placeholder}
            autoComplete="name"
            required
          />
          <FormField
            {...fieldProps("email")}
            type="email"
            placeholder={FORM_FIELDS.email.placeholder}
            autoComplete="email"
            required
          />
          <FormField
            {...phoneFieldProps()}
            type="tel"
            inputMode="numeric"
            maxLength={FORM_RULES.phoneLength}
            placeholder={FORM_FIELDS.phone.placeholder}
            autoComplete="tel-national"
            required
          />
          <FormField
            {...fieldProps("service")}
            as="select"
            required
            className={cn(!selectedService && "text-body")}
          >
            <option value="">{FORM_FIELDS.service.placeholder}</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FormField>
          <FormField
            {...fieldProps("company")}
            placeholder={FORM_FIELDS.company.placeholder}
            autoComplete="organization"
          />
          <FormField {...fieldProps("subject")} placeholder={FORM_FIELDS.subject.placeholder} />
          <FormField
            {...fieldProps("message")}
            as="textarea"
            placeholder={FORM_FIELDS.message.placeholder}
            wrapperClassName="md:col-span-2"
            required
          />
        </div>
        {/* Honeypot: kept out of sight and out of the tab order. */}
        <div className="hidden" aria-hidden="true">
          <FormField {...fieldProps("website")} tabIndex={-1} autoComplete="off" />
        </div>
        <Button type="submit" withArrowCircle disabled={isSubmitting} className="mt-6.5">
          {isSubmitting ? FORM_MESSAGES.submitting : FORM_MESSAGES.submit}
        </Button>
      </form>
    </>
  );
}
