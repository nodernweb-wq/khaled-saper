import { S3Client, ListObjectsV2Command, DeleteObjectsCommand } from "@aws-sdk/client-s3";

export const BUCKET = process.env.R2_BUCKET;
export const PUBLIC_URL = (process.env.NEXT_PUBLIC_R2_PUBLIC_URL || "").replace(/\/$/, "");
export const MAX_BYTES = Number(process.env.R2_MAX_BYTES) || 5 * 1024 ** 3;

export const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID || "", secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "" },
  // مهم مع R2: من غيرهم الـ presigned URL ممكن يفشل في النسخ الجديدة من الـ SDK
  requestChecksumCalculation: "WHEN_REQUIRED",
  responseChecksumValidation: "WHEN_REQUIRED",
});

export async function listAll(prefix = "") {
  const out = [];
  let token;
  do {
    const r = await r2.send(new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix || undefined, ContinuationToken: token }));
    out.push(...(r.Contents || []));
    token = r.IsTruncated ? r.NextContinuationToken : undefined;
  } while (token);
  return out;
}

// بيمسح أي ملف في uploads/ مش مذكور في المحتوى وعدّى عليه أكتر من ساعة (فترة سماح للرفع قبل الحفظ)
export async function cleanupOrphans(contentJson, graceMs = 3600_000) {
  const objs = await listAll("uploads/");
  const dead = objs.filter((o) => Date.now() - new Date(o.LastModified).getTime() > graceMs && !contentJson.includes(o.Key));
  for (let i = 0; i < dead.length; i += 1000) {
    await r2.send(new DeleteObjectsCommand({ Bucket: BUCKET, Delete: { Objects: dead.slice(i, i + 1000).map((o) => ({ Key: o.Key })), Quiet: true } }));
  }
  return dead.length;
}
