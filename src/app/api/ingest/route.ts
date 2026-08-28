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

  const payload = {
    ...(body as object),
    receivedAt: new Date().toISOString(),
  };

  // Write latest (overwrite) and append to history in parallel
  await Promise.all([
    db.collection("scans").doc("latest").set(payload),
    db.collection("scan_history").add(payload),
  ]);

  // Keep only last 50 history entries (trim oldest)
  const old = await db
    .collection("scan_history")
    .orderBy("receivedAt", "desc")
    .offset(50)
    .limit(100)
    .get();
  if (!old.empty) {
    const batch = db.batch();
    old.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }

  return NextResponse.json({ ok: true });
}
