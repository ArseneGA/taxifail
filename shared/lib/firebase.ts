import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Eagerly initialized — safe, no API key validation at init time
export const db      = getFirestore(app);
export const storage = getStorage(app);

// Lazy auth — only initialized on client side when needed
// avoids `auth/invalid-api-key` during SSR pre-rendering at build time
let _auth: import("firebase/auth").Auth | null = null;
export function getAuth() {
  if (!_auth) {
    // Dynamic require so this module is never evaluated server-side at build
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getAuth: _getAuth } = require("firebase/auth");
    _auth = _getAuth(app);
  }
  return _auth!;
}

/** Convenience re-export for pages that need it */
export { app };
