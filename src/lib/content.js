import { unstable_cache } from "next/cache";
import site from "@/data/site";
import { adminDb } from "./firebaseAdmin";
import { deepMerge } from "./merge";

// مفاتيح بتتاخد دايماً من site.js (مش بتتعدّل من اللوحة)، حتى لو اتحفظت قديم في Firestore
const LOCKED = ["url", "lang", "dir", "locale", "themeColor", "socials"];

const load = unstable_cache(
  async () => {
    const db = adminDb();
    if (!db) return site; // Firebase مش مظبوط: الموقع يشتغل بالمحتوى الافتراضي
    const snap = await db.doc("content/site").get();
    if (!snap.exists) return site;
    const merged = deepMerge(site, snap.data().data);
    for (const k of LOCKED) merged[k] = site[k];
    return merged;
  },
  ["site-content"],
  { tags: ["site"], revalidate: 3600 }
);

export async function getSite() {
  try { return await load(); }
  catch (e) { console.error("getSite", e); return site; }
}
