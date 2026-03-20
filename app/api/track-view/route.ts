import { NextRequest, NextResponse } from "next/server";
import { recordView } from "@/backend/downloads";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? undefined;
  const userAgent = req.headers.get("user-agent") ?? undefined;
  const referrer = req.headers.get("referer") ?? undefined;
  const { source, utm_source, utm_medium, utm_campaign } = await req.json().catch(() => ({ source: undefined, utm_source: undefined, utm_medium: undefined, utm_campaign: undefined }));

  recordView({ ip, userAgent, referrer, source, utm_source, utm_medium, utm_campaign });

  return NextResponse.json({ ok: true });
}
