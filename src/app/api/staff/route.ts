import { NextRequest, NextResponse } from "next/server";
import { db, storage } from "@/lib/firebase-admin";
import { verifyStaff } from "@/lib/staff-auth";
import { stripSensitive } from "@/lib/sanitize";

export const dynamic = "force-dynamic";

const SIGNED_URL_TTL_MS = 60 * 60 * 1000;

/** Object path for a camera image: new records store image_object; legacy ones a public URL. */
function objectPath(cam: Record<string, unknown>, bucketName: string): string | null {
  if (typeof cam.image_object === "string") return cam.image_object;
  if (typeof cam.image_url === "string") {
    const prefix = `https://storage.googleapis.com/${bucketName}/`;
    if (cam.image_url.startsWith(prefix)) return decodeURIComponent(cam.image_url.slice(prefix.length));
  }
  return null;
}

async function prepareScan<T extends Record<string, unknown> | null | undefined>(scan: T): Promise<T> {
  if (!scan || !Array.isArray(scan.cameras)) return scan;
  const bucket = storage.bucket();
  const cameras = await Promise.all(
    (scan.cameras as Record<string, unknown>[]).map(async (raw) => {
      const path = objectPath(raw, bucket.name);
      const cam: Record<string, unknown> = stripSensitive(raw);
      delete cam.image_object;
      delete cam.image_url;
      if (path) {
        try {
          const [url] = await bucket.file(path).getSignedUrl({
            action: "read",
            expires: Date.now() + SIGNED_URL_TTL_MS,
          });
          cam.image_url = url;
        } catch (err) {
          console.error("Failed to sign image URL:", err);
        }
      }
      return cam;
    })
  );
  return { ...scan, cameras } as T;
}

export async function GET(req: NextRequest) {
  if (!(await verifyStaff(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [latestDoc, historySnap] = await Promise.all([
    db.collection("scans").doc("latest").get(),
    db.collection("scan_history").orderBy("receivedAt", "desc").limit(20).get(),
  ]);

  const latest = latestDoc.exists ? latestDoc.data() : null;
  const history = historySnap.docs.map((d) => ({ id: d.id, ...d.data() }));

  // Derive camera health and sustained inactivity from history
  const cameraHealth: Record<number, { failedRecently: boolean; sustainedInactivity: boolean }> = {};

  if (latest && Array.isArray((latest as Record<string, unknown>).cameras)) {
    const cameras = (latest as { cameras: { camera_index: number }[] }).cameras;
    for (const cam of cameras) {
      const idx = cam.camera_index;

      const recentForCam = history
        .flatMap((s) => {
          const scan = s as { cameras?: { camera_index: number; error?: string | null; analysis?: { unusual_inactivity?: boolean } }[] };
          return (scan.cameras ?? []).filter((c) => c.camera_index === idx);
        })
        .slice(0, 5);

      const failedRecently = recentForCam.slice(0, 3).every((c) => c.error);
      const sustainedInactivity =
        recentForCam.length >= 3 &&
        recentForCam.slice(0, 3).every((c) => c.analysis?.unusual_inactivity === true);

      cameraHealth[idx] = { failedRecently, sustainedInactivity };
    }
  }

  const [safeLatest, ...safeHistory] = await Promise.all([
    prepareScan(latest as Record<string, unknown> | null),
    ...history.slice(0, 10).map((h) => prepareScan(h as Record<string, unknown>)),
  ]);

  return NextResponse.json(
    { latest: safeLatest, history: safeHistory, cameraHealth },
    { headers: { "Cache-Control": "no-store" } }
  );
}
