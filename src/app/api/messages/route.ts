import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { listMessages } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(req: Request): boolean {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return false;
  const header = req.headers.get("authorization") || "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = Buffer.from(given);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** GET /api/messages  with header  Authorization: Bearer <ADMIN_TOKEN> */
export async function GET(req: Request) {
  if (!process.env.ADMIN_TOKEN) return new NextResponse(null, { status: 404 });
  if (!authorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json({ messages: await listMessages() });
}
