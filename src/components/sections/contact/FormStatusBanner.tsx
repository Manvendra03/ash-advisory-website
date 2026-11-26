"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useRef } from "react";

import { FORM_MESSAGES } from "@/constants/form";
import { preferredScrollBehavior } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function FormStatusBanner({ status }: { status: "idle" | "success" | "failure" }) {
  const ref = useRef<HTMLDivElement>(null);
  const isSuccess = status === "success";
  const Icon = isSuccess ? CircleCheck : CircleAlert;

  useEffect(() => {
    if (status === "idle") return;
    ref.current?.scrollIntoView({ behavior: preferredScrollBehavior(), block: "center" });
  }, [status]);

  return (
    <div ref={ref} role="status">
      {status !== "idle" && (
        <div
          className={cn(
            "mb-5.5 flex items-start gap-3 rounded-input border px-5 py-4 text-label",
            isSuccess
              ? "border-success-line bg-success-soft text-success"
              : "border-error bg-error-soft text-error-text",
          )}
        >
          <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>
            {isSuccess ? (
              <>
                <strong>{FORM_MESSAGES.successTitle}</strong> {FORM_MESSAGES.success}
              </>
            ) : (
              FORM_MESSAGES.failure
            )}
          </p>
        </div>
      )}
    </div>
  );
}
