import { NextRequest, NextResponse } from "next/server";
import { db, storage } from "@/lib/firebase-admin";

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

  const raw = body as {
    cameras: Array<Record<string, unknown>>;
    scannedAt?: string;
  };

  const scannedAt = raw.scannedAt ?? new Date().toISOString();
  const bucket = storage.bucket();

  // Upload images to Firebase Storage and replace image_data with image_url
  const cameras = await Promise.all(
    raw.cameras.map(async (cam) => {
      const entry = { ...cam };

      if (typeof entry.image_data === "string" && entry.image_data.length > 0) {
        const filename = (entry.image_filename as string | undefined) ?? `cam${entry.camera_index}_${Date.now()}.jpg`;
        const storagePath = `captures/${scannedAt.replace(/[:.]/g, "-")}/${filename}`;

        try {
          const buffer = Buffer.from(entry.image_data, "base64");
          const file = bucket.file(storagePath);
          await file.save(buffer, {
            contentType: "image/jpeg",
            public: true,
          });
          entry.image_url = `https://storage.googleapis.com/${bucket.name}/${storagePath}`;
        } catch (err) {
          console.error(`Failed to upload image for camera ${entry.camera_index}:`, err);
        }

        // Don't store raw base64 in Firestore — just the URL
        delete entry.image_data;
        delete entry.image_filename;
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

  // Trim history to last 50 entries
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
