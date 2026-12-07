import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";

/** Firebase web app, or null when env vars are missing. Safe on server and client. */
export function getFirebaseApp(): FirebaseApp | null {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!apiKey || !projectId) return null;
  if (getApps().length) return getApp();
  return initializeApp({
    apiKey,
    projectId,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  });
}
