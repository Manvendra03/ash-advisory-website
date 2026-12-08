"use client";

import { Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { CONTACT_INFO } from "@/constants/contact";
import { callbackSchema } from "@/lib/validation/callbackSchema";
import { digitsOnly } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "failure";
type Errors = Partial<Record<"name" | "phone", string>>;

const inputClass =
  "h-14 w-full rounded-xl border border-line bg-white px-5 text-base text-heading placeholder:text-muted focus:border-accent focus:outline-none focus:ring-3 focus:ring-accent/30";

export function CallbackButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const open = () => {
    setStatus("idle");
    setErrors({});
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => dialogRef.current?.close(), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const result = callbackSchema.safeParse({ name, phone, website });
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      if (!response.ok) throw new Error("failed");
      setName("");
      setPhone("");
      setStatus("success");
    } catch {
      setStatus("failure");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="fixed right-5.5 bottom-5.5 z-30 inline-flex items-center gap-2.5 rounded-full border-0 bg-heading px-5 py-3 text-[13px] font-semibold text-white shadow-to-top transition-transform outline-none hover:scale-105 focus:outline-none focus-visible:outline-none"
      >
        <Phone className="size-4" aria-hidden="true" />
        Call Me Back
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="callback-title"
        onClick={(event) => event.target === dialogRef.current && close()}
        className="m-auto w-[calc(100%-2rem)] max-w-120 rounded-2xl p-0 backdrop:bg-heading/60"
      >
        <div className="relative p-9">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 text-body hover:text-heading"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
          <h2 id="callback-title" className="pr-8 text-2xl leading-tight font-bold text-heading">
            Request a Call Back
          </h2>
          <p className="mt-2 text-base leading-relaxed text-body">
            Leave your details and our team at Asht Advisory will call you back shortly.
          </p>

          {status === "success" ? (
            <p role="status" className="mt-5 rounded-xl bg-success-soft p-3.5 text-sm text-success">
              Thank you! We have received your request and will call you soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-3.5">
              <div>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your Name"
                  aria-label="Your Name"
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                  className={inputClass}
                />
                {errors.name && (
                  <p className="mt-1.5 pl-1 text-xs text-error-text">{errors.name}</p>
                )}
              </div>
              <div>
                <input
                  value={phone}
                  onChange={(event) => setPhone(digitsOnly(event.target.value, 10))}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  aria-invalid={Boolean(errors.phone)}
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel-national"
                  className={inputClass}
                />
                {errors.phone && (
                  <p className="mt-1.5 pl-1 text-xs text-error-text">{errors.phone}</p>
                )}
              </div>
              {/* Honeypot: kept out of sight and out of the tab order. */}
              <input
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              {status === "failure" && (
                <p role="alert" className="text-xs text-error-text">
                  Something went wrong. Please try again.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-1 h-14 rounded-xl bg-accent px-6 text-base font-semibold text-heading transition-colors hover:bg-accent-hover disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Request Call Back"}
              </button>
            </form>
          )}

          <hr className="mt-5 border-line" />
          <p className="mt-5 text-center text-base text-body">
            Prefer to call now?{" "}
            <a href={CONTACT_INFO.phoneHref} className="font-semibold text-heading">
              📞 {CONTACT_INFO.phoneDisplay}
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
