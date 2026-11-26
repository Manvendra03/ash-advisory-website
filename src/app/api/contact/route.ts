import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/validation/contactSchema";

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

  // TODO: connect email service (e.g. Resend / SMTP) and send `result.data`.
  // Until then, enquiries are validated but NOT delivered or stored.

  return NextResponse.json({ ok: true });
}
