import { NextResponse } from "next/server";

import { CALL_TIME_OPTIONS, FORM_FIELDS, SERVICE_OPTIONS } from "@/constants/form";
import { sendEnquiryMail } from "@/lib/mail";
import { contactSchema } from "@/lib/validation/contactSchema";
import type { SelectOption } from "@/types";

function labelFor(options: readonly SelectOption[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value;
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { ok: false, errors: result.error.issues.map(({ path, message }) => ({ path, message })) },
      { status: 400 },
    );
  }

  // Bots fill the hidden field. Report success so they do not retry, and discard the message.
  if (result.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { name, phone, callTime, service, message } = result.data;

  try {
    await sendEnquiryMail({
      subject: "New Contact Enquiry",
      intro: "You have received a new enquiry through the contact form on your website.",
      fields: {
        [FORM_FIELDS.name.label]: name,
        [FORM_FIELDS.phone.label]: phone,
        [FORM_FIELDS.callTime.label]: labelFor(CALL_TIME_OPTIONS, callTime),
        [FORM_FIELDS.service.label]: labelFor(SERVICE_OPTIONS, service),
        [FORM_FIELDS.message.label]: message,
      },
    });
  } catch (error) {
    console.error("Contact enquiry email failed:", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
