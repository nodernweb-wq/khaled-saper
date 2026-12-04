import fs from "node:fs";
import path from "node:path";

const cache = new Map();
export function exists(src) {
  if (!src) return false;
  if (src.startsWith("https://")) return true; // ملفات R2
  if (!src.startsWith("/") || src.includes("..")) return false;
  if (!cache.has(src)) cache.set(src, fs.existsSync(path.join(process.cwd(), "public", src)));
  return cache.get(src);
}
