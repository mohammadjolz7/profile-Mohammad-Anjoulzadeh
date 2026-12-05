import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { addMessage } from "@/lib/store";
import { notifyNewMessage } from "@/lib/notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

export async function POST(req: Request) {
  const ip = clientIp(req);

  const limit = rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((i) => String(i.path[0]));
    // A filled honeypot looks like success to bots, and nothing is saved.
    if (fields.includes("website")) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: "validation", fields }, { status: 422 });
  }

  const { name, email, message, locale } = parsed.data;
  try {
    const saved = await addMessage({ name, email, message, locale, ip });
    await notifyNewMessage(saved);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] could not save message:", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
