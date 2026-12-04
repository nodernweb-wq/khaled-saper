import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

function app() {
  if (getApps().length) return getApps()[0];
  const { FIREBASE_PROJECT_ID: projectId, FIREBASE_CLIENT_EMAIL: clientEmail, FIREBASE_PRIVATE_KEY: key } = process.env;
  if (!projectId || !clientEmail || !key) return null;
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey: key.replace(/\\n/g, "\n") }) });
}

export function adminDb() {
  const a = app();
  return a ? getFirestore(a) : null;
}

export async function requireAdmin(req) {
  const a = app();
  if (!a) throw new HttpError(500, "إعدادات Firebase Admin ناقصة في .env.local");
  const h = req.headers.get("authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token) throw new HttpError(401, "سجّل دخول الأول");
  let dec;
  try { dec = await getAuth(a).verifyIdToken(token); } catch { throw new HttpError(401, "الجلسة انتهت، سجّل دخول تاني"); }
  const allowed = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!dec.email || !allowed.includes(dec.email.toLowerCase())) throw new HttpError(403, "الإيميل ده مش مصرّح له بالدخول للوحة التحكم");
  return dec;
}

// wrapper موحّد للـ API routes
export const route = (fn) => async (req) => {
  try { return await fn(req); }
  catch (e) {
    if (!e.status) console.error(e);
    return Response.json({ error: e.status ? e.message : "حصل خطأ في السيرفر" }, { status: e.status || 500 });
  }
};
