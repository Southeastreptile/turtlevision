import { NextResponse } from "next/server";
import { triggerScan } from "@/lib/turtle-api";

export async function POST() {
  const result = await triggerScan();
  if (result.ok) {
    return NextResponse.json({ ...result });
  }
  const status = result.offline ? 503 : 502;
  return NextResponse.json({ ...result }, { status });
}
