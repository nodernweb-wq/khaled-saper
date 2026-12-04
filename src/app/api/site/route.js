import { revalidatePath, revalidateTag } from "next/cache";
import site from "@/data/site";
import { adminDb, requireAdmin, route, HttpError } from "@/lib/firebaseAdmin";
import { deepMerge } from "@/lib/merge";
import { cleanupOrphans } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LOCKED = ["url", "lang", "dir", "locale", "themeColor", "socials"]; // مش بتتعدّل من اللوحة

export const GET = route(async (req) => {
  await requireAdmin(req);
  const snap = await adminDb().doc("content/site").get();
  const content = deepMerge(site, snap.exists ? snap.data().data : {});
  return Response.json({ content, defaults: site });
});

export const POST = route(async (req) => {
  const user = await requireAdmin(req);
  const { content } = await req.json();
  if (!content || typeof content !== "object" || Array.isArray(content)) throw new HttpError(400, "بيانات غلط");
  const clean = JSON.parse(JSON.stringify(content));
  for (const k of LOCKED) clean[k] = site[k];
  const json = JSON.stringify(clean);
  if (json.length > 800_000) throw new HttpError(413, "المحتوى كبير أوي");

  await adminDb().doc("content/site").set({ data: clean, updatedAt: new Date().toISOString(), updatedBy: user.email });
  revalidateTag("site");
  revalidatePath("/", "layout");

  let deleted = 0;
  try { deleted = await cleanupOrphans(json); } catch (e) { console.error("cleanup", e); }
  return Response.json({ ok: true, deleted });
});
