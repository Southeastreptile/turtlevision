import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";

export async function POST(req: NextRequest) {
  // Validate ingest key
  const ingestKey = process.env.INGEST_KEY;
  if (ingestKey) {
    const provided = req.headers.get("X-Ingest-Key");
    if (provided !== ingestKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !("cameras" in body)) {
    return NextResponse.json({ error: "Missing cameras field" }, { status: 400 });
  }

  await db.collection("scans").doc("latest").set({
    ...(body as object),
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
