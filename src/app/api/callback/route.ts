import { NextResponse } from "next/server";

import { FORM_FIELDS } from "@/constants/form";
import { sendEnquiryMail } from "@/lib/mail";
import { callbackSchema } from "@/lib/validation/callbackSchema";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = callbackSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { name, phone, website } = result.data;

  // Bots fill the hidden field. Report success so they do not retry, and discard the request.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  try {
    await sendEnquiryMail({
      subject: "New Call Back Request",
      intro: "A visitor on your website has requested a call back.",
      fields: { [FORM_FIELDS.name.label]: name, [FORM_FIELDS.phone.label]: phone },
    });
  } catch (error) {
    console.error("Call back request email failed:", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
