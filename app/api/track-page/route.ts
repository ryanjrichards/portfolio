import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { recordPageView, getPageViewStats } from "@/backend/pageviews";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? undefined;
  const userAgent = req.headers.get("user-agent") ?? undefined;
  const referrer = req.headers.get("referer") ?? undefined;
  const { path, source, utm_source, utm_medium, utm_campaign } = await req.json().catch(() => ({ path: "/", source: undefined, utm_source: undefined, utm_medium: undefined, utm_campaign: undefined }));

  recordPageView({ path, ip, userAgent, referrer, source, utm_source, utm_medium, utm_campaign });

  return NextResponse.json({ ok: true });
}

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const stats = getPageViewStats();
  return NextResponse.json(stats);
}
