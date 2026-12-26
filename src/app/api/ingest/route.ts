import { NextRequest, NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { db, storage } from "@/lib/firebase-admin";
import { stripSensitive } from "@/lib/sanitize";

function keyMatches(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = createHash("sha256").update(provided).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  // Fail closed: no configured key means no ingest.
  const ingestKey = process.env.INGEST_KEY;
  if (!ingestKey || ingestKey.length < 32) {
    console.error("INGEST_KEY missing or shorter than 32 chars; rejecting ingest");
    return NextResponse.json({ error: "Ingest not configured" }, { status: 503 });
  }
  if (!keyMatches(req.headers.get("X-Ingest-Key"), ingestKey)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

  const raw = body as {
    cameras: Array<Record<string, unknown>>;
    scannedAt?: string;
  };

  const scannedAt = raw.scannedAt ?? new Date().toISOString();
  const bucket = storage.bucket();

  // Upload images to Firebase Storage and replace image_data with image_url
  const cameras = await Promise.all(
    raw.cameras.map(async (cam) => {
      const imageData = cam.image_data;
      const imageFilename = cam.image_filename;
      const entry: Record<string, unknown> = stripSensitive(cam);

      if (typeof imageData === "string" && imageData.length > 0) {
        const rawName = typeof imageFilename === "string" ? imageFilename : "";
        const filename = /^[\w.-]{1,100}$/.test(rawName) ? rawName : `cam${Number(entry.camera_index) || 0}_${Date.now()}.jpg`;
        const storagePath = `captures/${scannedAt.replace(/[:.]/g, "-")}/${filename}`;

        try {
          const buffer = Buffer.from(imageData, "base64");
          const file = bucket.file(storagePath);
          // Private object. Staff get short-lived signed URLs from /api/staff.
          await file.save(buffer, { contentType: "image/jpeg" });
          entry.image_object = storagePath;
        } catch (err) {
          console.error(`Failed to upload image for camera ${entry.camera_index}:`, err);
        }
      }

      return entry;
    })
  );

  const payload = {
    cameras,
    scannedAt,
    receivedAt: new Date().toISOString(),
  };

  // Write latest (overwrite) and append to history in parallel
  await Promise.all([
    db.collection("scans").doc("latest").set(payload),
    db.collection("scan_history").add(payload),
  ]);

  // Trim scan records older than HISTORY_RETENTION_DAYS (default 30). Time-based rather than a fixed
  // count, so the staff view's 24-hour window holds however many scans the operator's interval produces.
  // Only the Firestore records are trimmed; captured images in Storage are kept.
  const retentionDays = Number(process.env.HISTORY_RETENTION_DAYS) || 30;
  const cutoff = new Date(Date.now() - retentionDays * 24 * 60 * 60 * 1000).toISOString();
  const old = await db
    .collection("scan_history")
    .where("receivedAt", "<", cutoff)
    .limit(400)
    .get();
  if (!old.empty) {
    const batch = db.batch();
    old.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }

  return NextResponse.json({ ok: true });
}
