// Reserved for future use — on-demand scan trigger.
// Currently unused; results arrive via the push ingest endpoint (POST /api/ingest).
import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "On-demand scan not yet enabled" }, { status: 501 });
}
