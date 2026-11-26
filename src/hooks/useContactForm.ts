"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { SUCCESS_BANNER_DURATION_MS } from "@/constants/form";
import { ROUTES } from "@/constants/routes";
import {
  CONTACT_DEFAULT_VALUES,
  contactSchema,
  type ContactFormValues,
} from "@/lib/validation/contactSchema";

type SubmitStatus = "idle" | "success" | "failure";

export function useContactForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: CONTACT_DEFAULT_VALUES,
    mode: "onTouched",
  });

  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => setStatus("idle"), SUCCESS_BANNER_DURATION_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubmit = form.handleSubmit(
    async (values) => {
      setStatus("idle");
      try {
        const response = await fetch(ROUTES.CONTACT_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error(`Request failed with ${response.status}`);
        form.reset();
        setStatus("success");
      } catch {
        setStatus("failure");
      }
    },
    () => setStatus("idle"),
  );

  return { form, status, handleSubmit };
}
