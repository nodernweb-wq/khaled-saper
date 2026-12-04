import { unstable_cache } from "next/cache";
import site from "@/data/site";
import { adminDb } from "./firebaseAdmin";
import { deepMerge } from "./merge";

const load = unstable_cache(
  async () => {
    const db = adminDb();
    if (!db) return site; // Firebase مش مظبوط: الموقع يشتغل بالمحتوى الافتراضي
    const snap = await db.doc("content/site").get();
    return snap.exists ? deepMerge(site, snap.data().data) : site;
  },
  ["site-content"],
  { tags: ["site"], revalidate: 3600 }
);

export async function getSite() {
  try { return await load(); }
  catch (e) { console.error("getSite", e); return site; }
}
