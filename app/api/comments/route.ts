import { NextResponse } from "next/server";
import { COMMENTS_ENABLED } from "@/config/features";

function disabledResponse() {
  return NextResponse.json(
    { error: "comments_disabled", message: "Comments are currently disabled." },
    { status: 403 },
  );
}

export async function GET() {
  if (!COMMENTS_ENABLED) {
    return disabledResponse();
  }

  return NextResponse.json({ comments: [] });
}

export async function POST() {
  if (!COMMENTS_ENABLED) {
    return disabledResponse();
  }

  return disabledResponse();
}

export async function PUT() {
  return disabledResponse();
}

export async function PATCH() {
  return disabledResponse();
}

export async function DELETE() {
  return disabledResponse();
}
