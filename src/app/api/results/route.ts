import { NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";

export async function GET() {
  const [latestDoc, historySnap] = await Promise.all([
    db.collection("scans").doc("latest").get(),
    db.collection("scan_history").orderBy("receivedAt", "desc").limit(5).get(),
  ]);

  const latest = latestDoc.exists ? latestDoc.data() : null;
  const history = historySnap.docs.map((d) => ({ id: d.id, ...d.data() }));

  return NextResponse.json({ latest, history });
}
