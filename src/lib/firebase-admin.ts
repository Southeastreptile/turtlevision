import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "turtlevision";

function initAdmin(): App {
  if (getApps().length > 0) return getApps()[0]!;

  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (serviceAccount) {
    return initializeApp({
      credential: cert(JSON.parse(serviceAccount)),
      storageBucket: `${PROJECT_ID}.firebasestorage.app`,
    });
  }

  return initializeApp({
    storageBucket: `${PROJECT_ID}.firebasestorage.app`,
  });
}

initAdmin();

export const db = getFirestore();
export const storage = getStorage();
