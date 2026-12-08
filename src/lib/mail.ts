// Server only: reads SMTP credentials. Import from API routes, never from client components.
import nodemailer from "nodemailer";

import { SITE_CONFIG } from "@/constants/site";

interface EnquiryMail {
  subject: string;
  /** Opening line saying what the visitor did. */
  intro: string;
  /** Label and value pairs, listed in this order. Empty values are shown as "-". */
  fields: Record<string, string>;
}

// Fixed to India time: hosting servers usually run on UTC.
const receivedAtFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

/** Emails an enquiry through Gmail SMTP. Throws if it is not configured or sending fails. */
export async function sendEnquiryMail({ subject, intro, fields }: EnquiryMail): Promise<void> {
  const { SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;

  if (!SMTP_USER || !SMTP_PASS) {
    throw new Error("Email is not configured: set SMTP_USER and SMTP_PASS.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // Fail early so the visitor is not left waiting.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const details = Object.entries(fields)
    .map(([label, value]) => `${label}: ${value || "Not provided"}`)
    .join("\n");

  // Plain text only, so nothing a visitor types is rendered as HTML.
  const text = [
    "Hello Team,",
    intro,
    `Details:\n${details}`,
    `Received on: ${receivedAtFormat.format(new Date())} (IST)`,
    "Please contact them at the earliest.",
    `Regards,\n${SITE_CONFIG.name} Website`,
  ].join("\n\n");

  await transporter.sendMail({
    from: SMTP_USER,
    to: ENQUIRY_TO || SMTP_USER,
    subject,
    text,
  });
}
