import Image from "next/image";
import { exists } from "@/lib/assets";

// next/image (fill). الصورة مش موجودة => مكان فاضي (أو null لو fallback="none"). مفيش صورة مكسورة.
export default function Img({ src, alt = "", sizes, priority = false, quality = 75, className = "", fallback = "box" }) {
  if (!exists(src)) {
    if (fallback === "none") return null;
    return <div role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_10%,#dfe6f5,#c9d3ea_70%)]" />;
  }
  const fit = /(^|\s)object-(contain|cover|fill|none|scale-down)/.test(className) ? "" : "object-cover ";
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={`${fit}${className}`} />;
}
