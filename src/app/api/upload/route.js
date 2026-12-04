import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { requireAdmin, route, HttpError } from "@/lib/firebaseAdmin";
import { BUCKET, MAX_BYTES, PUBLIC_URL, listAll, r2 } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LIMITS = { image: 5 * 1024 * 1024, video: 100 * 1024 * 1024 };
const TYPES = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "video/mp4": "mp4", "video/webm": "webm" };
const mb = (b) => (b / 1024 / 1024).toFixed(1);

export const POST = route(async (req) => {
  await requireAdmin(req);
  const { contentType, size, kind } = await req.json();
  const ext = TYPES[contentType];
  if (!LIMITS[kind] || !ext || !contentType.startsWith(`${kind}/`)) throw new HttpError(400, "نوع الملف مش مدعوم (صور: jpg/png/webp، فيديو: mp4/webm)");
  if (!Number.isFinite(size) || size <= 0) throw new HttpError(400, "حجم الملف غلط");
  if (size > LIMITS[kind]) throw new HttpError(413, `الحد الأقصى ${mb(LIMITS[kind])}MB لل${kind === "video" ? "فيديو" : "صورة"}`);

  const used = (await listAll()).reduce((a, o) => a + (o.Size || 0), 0);
  if (used + size > MAX_BYTES) throw new HttpError(413, `المساحة مليانة: مستخدم ${mb(used)}MB من ${mb(MAX_BYTES)}MB`);

  const key = `uploads/${kind}s/${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`;
  const uploadUrl = await getSignedUrl(r2, new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType }), { expiresIn: 600 });
  return Response.json({ uploadUrl, publicUrl: `${PUBLIC_URL}/${key}`, key });
});
