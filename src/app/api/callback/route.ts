import { NextResponse } from "next/server";

import { callbackSchema } from "@/lib/validation/callbackSchema";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = callbackSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // TODO: connect email/CRM service and send `result.data`.
  // Until then, requests are validated but NOT delivered or stored.

  return NextResponse.json({ ok: true });
}
