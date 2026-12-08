import { NextRequest } from "next/server";
import { getAuth } from "firebase-admin/auth";
import "@/lib/firebase-admin";

const ALLOWED_DOMAIN = (process.env.STAFF_EMAIL_DOMAIN ?? "southeastreptile.org").toLowerCase();

/** Returns the verified staff email, or null. Fails closed. */
export async function verifyStaff(req: NextRequest): Promise<string | null> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  try {
    const decoded = await getAuth().verifyIdToken(authHeader.slice(7), true);
    const email = (decoded.email ?? "").toLowerCase();
    if (!decoded.email_verified) return null;
    if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) return null;
    return email;
  } catch {
    return null;
  }
}
