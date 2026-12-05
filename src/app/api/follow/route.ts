import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import { followerCount, isFollowing, setFollowing } from "@/lib/store";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE = "mz_vid";

export async function GET(req: NextRequest) {
  const vid = req.cookies.get(COOKIE)?.value;
  const [count, following] = await Promise.all([followerCount(), isFollowing(vid)]);
  return NextResponse.json({ count, following });
}

async function change(req: NextRequest, follow: boolean) {
  const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
  if (!rateLimit(`follow:${ip}`, 30, 60 * 60 * 1000).ok) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  const existing = req.cookies.get(COOKIE)?.value;
  const vid = existing && /^[0-9a-f-]{36}$/.test(existing) ? existing : randomUUID();
  const count = await setFollowing(vid, follow);
  const res = NextResponse.json({ count, following: follow });
  res.cookies.set(COOKIE, vid, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}

export const POST = (req: NextRequest) => change(req, true);
export const DELETE = (req: NextRequest) => change(req, false);
