import { NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";

export async function GET() {
  const doc = await db.collection("scans").doc("latest").get();
  if (!doc.exists) {
    return NextResponse.json({ data: null });
  }
  return NextResponse.json({ data: doc.data() });
}
