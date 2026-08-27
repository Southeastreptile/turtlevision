import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function initAdmin(): App {
  if (getApps().length > 0) return getApps()[0]!;

  // On Firebase App Hosting, GOOGLE_APPLICATION_CREDENTIALS is set automatically.
  // For local dev, either set that env var to a service account JSON path,
  // or set FIREBASE_SERVICE_ACCOUNT to the JSON content as a string.
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (serviceAccount) {
    return initializeApp({
      credential: cert(JSON.parse(serviceAccount)),
    });
  }

  // Default initialization — works on Firebase App Hosting and anywhere
  // GOOGLE_APPLICATION_CREDENTIALS is set.
  return initializeApp();
}

initAdmin();

export const db = getFirestore();
