import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";
import { getAuth } from "firebase-admin/auth";

const ALLOWED_DOMAIN = process.env.STAFF_EMAIL_DOMAIN ?? "southeastreptile.org";

async function verifyStaffToken(req: NextRequest): Promise<boolean> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return false;
  const idToken = authHeader.slice(7);
  try {
    const decoded = await getAuth().verifyIdToken(idToken);
    return (decoded.email ?? "").endsWith(`@${ALLOWED_DOMAIN}`);
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  if (!(await verifyStaffToken(req))) {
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

  return NextResponse.json({ latest, history: history.slice(0, 10), cameraHealth });
}
