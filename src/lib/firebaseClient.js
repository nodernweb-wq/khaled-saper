import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// lazy عشان الـ build ميفشلش لو المتغيرات مش موجودة
export function getAuthInstance() {
  const app = getApps().length ? getApp() : initializeApp({
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  });
  return getAuth(app);
}

export async function authFetch(url, opts = {}) {
  const u = getAuthInstance().currentUser;
  if (!u) throw new Error("سجّل دخول الأول");
  const token = await u.getIdToken();
  const res = await fetch(url, { ...opts, headers: { "Content-Type": "application/json", ...opts.headers, Authorization: `Bearer ${token}` } });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error || `خطأ ${res.status}`);
  return j;
}
