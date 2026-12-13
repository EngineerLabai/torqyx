import { NextResponse } from "next/server";
import { buildRobotsTxt } from "@/lib/robots";

export const dynamic = "force-static";

export async function GET() {
  return new NextResponse(buildRobotsTxt(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
