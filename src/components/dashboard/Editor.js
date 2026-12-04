"use client";
import { createContext, useContext, useRef, useState } from "react";
import { authFetch } from "@/lib/firebaseClient";

export const TABS = {
  hero: "الهيرو", about: "عني", works: "الأعمال", art: "الفن التشكيلي", services: "الخدمات", steps: "خطوات التعاون",
  reviews: "آراء العملاء", stats: "الأرقام", marquee: "شريط الأماكن", social: "السوشيال", cta: "قسم التواصل",
  header: "الهيدر", footer: "الفوتر", links: "الروابط", seo: "SEO", person: "بيانات الشخص", sections: "ترتيب الأقسام", ui: "نصوص الواجهة",
};
const SEC = { hero: "الهيرو", marquee: "شريط الأماكن", stats: "الأرقام", social: "السوشيال", about: "عني", works: "الأعمال", art: "الفن التشكيلي", services: "الخدمات", steps: "خطوات التعاون", reviews: "آراء العملاء", cta: "التواصل" };
const L = {
  title: "العنوان", text: "النص", label: "النص الظاهر", eyebrow: "العنوان الصغير", sub: "وصف قصير", badge: "الشارة", alt: "وصف الصورة (alt)",
  src: "الصورة", img: "لوجو البراند", image: "الصورة", cover: "صورة الغلاف", video: "الفيديو", href: "الرابط", message: "رسالة واتساب", logo: "اللوجو", nav: "روابط القائمة",
  items: "العناصر", chips: "الكلمات", filters: "التصنيفات", initial: "عدد الأعمال في البداية", primary: "الزر الأساسي", secondary: "الزر الثانوي",
  quick: "الأزرار السريعة", tone: "اللون", eyebrowTone: "لون العنوان الصغير", icon: "الأيقونة", emoji: "الإيموجي", value: "القيمة", wide: "عريض",
  on: "ظاهر", titleHidden: "إخفاء العنوان", ratio: "نسبة الصورة", cat: "التصنيف", id: "المعرّف", whatsapp: "رقم واتساب (بكود الدولة بدون +)",
  whatsappMessage: "رسالة واتساب الافتراضية", instagram: "إنستجرام", facebook: "فيسبوك", tiktok: "تيك توك", youtube: "يوتيوب", button: "نص الزر",
  name: "الاسم", jobTitle: "المسمى الوظيفي", company: "الشركة", description: "الوصف", keywords: "الكلمات المفتاحية", ogImage: "صورة المشاركة (1200×630)",
  country: "كود الدولة", countryName: "اسم الدولة", copyright: "حقوق النشر", skip: "تخطي للمحتوى", menu: "القائمة", closeMenu: "إغلاق القائمة",
  mainNav: "القائمة الرئيسية", play: "تشغيل", watch: "مشاهدة", more: "عرض المزيد", verified: "تجربة حقيقية",
  hero: "الهيرو", about: "عني", works: "الأعمال", seo: "SEO", links: "الروابط", header: "الهيدر", footer: "الفوتر", person: "بيانات الشخص",
};
const lab = (k) => (typeof k === "number" ? `#${k + 1}` : L[k] || k);
const MEDIA = { img: "image", src: "image", image: "image", cover: "image", ogImage: "image", video: "video" };
const LTR = new Set(["href", "whatsapp", "instagram", "facebook", "tiktok", "youtube", "ogImage", "country"]);
const LONG = new Set(["text", "description", "message", "whatsappMessage", "sub"]);
const ICONS = ["video", "trend", "palette", "mail", "clock", "building", "hand", "eye", "bag", "share", "play", "check", "whatsapp", "instagram", "tiktok", "youtube"];
const RATIOS = ["1/1", "3/4", "4/5", "5/4", "4/3", "16/9", "9/16"];
const FIXED = new Set(["sections", "social.chips"]); // مفيش إضافة/حذف
const KEEP = new Set(["tone", "icon", "ratio", "cat"]);

const inp = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] text-navy outline-none focus:border-orange";
const sbtn = "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line bg-white text-[12px] text-navy hover:border-orange";

const Ctx = createContext(null);
const useCtx = () => useContext(Ctx);
const getAt = (o, p) => p.reduce((a, k) => a?.[k], o);

function blankOf(t, key) {
  if (Array.isArray(t)) return [];
  if (t && typeof t === "object") {
    const o = Object.fromEntries(Object.entries(t).map(([k, v]) => [k, blankOf(v, k)]));
    if ("id" in t) o.id = "n" + Date.now().toString(36);
    return o;
  }
  if (typeof t === "string") return KEEP.has(key) ? t : "";
  return typeof t === "number" ? 0 : false;
}
const itemTitle = (it, i) => (typeof it === "string" ? it : it.title || it.label || it.alt || it.badge || SEC[it.id] || it.id || `#${i + 1}`);

/* ---------------- رفع الميديا ---------------- */
async function compressImage(file, max = 1920) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  const out = await new Promise((r) => c.toBlob(r, "image/webp", 0.82));
  return out && out.size < file.size ? out : file;
}

async function uploadMedia(file, kind, onProgress) {
  if (!file.type.startsWith(kind + "/")) throw new Error(kind === "video" ? "اختار ملف فيديو (mp4 أو webm)" : "اختار صورة");
  if (kind === "video" && file.size > 100 * 1024 * 1024) throw new Error("الفيديو أكبر من 100 ميجا، صغّره الأول");
  const blob = kind === "image" ? await compressImage(file) : file;
  const j = await authFetch("/api/upload", { method: "POST", body: JSON.stringify({ contentType: blob.type, size: blob.size, kind }) });
  await new Promise((ok, no) => {
    const x = new XMLHttpRequest();
    x.open("PUT", j.uploadUrl);
    x.setRequestHeader("Content-Type", blob.type);
    x.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    x.onload = () => (x.status < 300 ? ok() : no(new Error(`فشل الرفع (${x.status})`)));
    x.onerror = () => no(new Error("فشل الرفع، اتأكد من إعداد CORS على الـ bucket"));
    x.send(blob);
  });
  return j.publicUrl;
}

function MediaField({ path, value, kind }) {
  const { set } = useCtx();
  const ref = useRef(null);
  const [p, setP] = useState(null);
  const [err, setErr] = useState("");
  async function pick(e) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setErr(""); setP(0);
    try { set(path, await uploadMedia(f, kind, setP)); } catch (x) { setErr(x.message); }
    setP(null);
  }
  return (
    <div className="rounded-2xl border border-dashed border-line p-3">
      <span className="mb-2 block text-[12.5px] font-bold text-muted">{lab(path.at(-1))}{kind === "video" ? " (حد أقصى 100MB)" : ""}</span>
      <div className="flex flex-wrap items-center gap-3">
        <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-band text-[11px] text-muted">
          {!value ? "مفيش" : kind === "video" ? <video src={value} preload="metadata" className="h-full w-full object-cover" /> : <img src={value} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="grid flex-1 gap-2">
          <input ref={ref} type="file" hidden accept={kind === "video" ? "video/mp4,video/webm" : "image/jpeg,image/png,image/webp"} onChange={pick} />
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={p !== null} onClick={() => ref.current.click()} className="rounded-full bg-navy px-5 py-2 text-[13px] font-bold text-white disabled:opacity-60">
              {p !== null ? `جاري الرفع ${p}%` : value ? "استبدال" : "رفع"}
            </button>
            {value && p === null && <button type="button" onClick={() => set(path, "")} className="rounded-full border border-line px-5 py-2 text-[13px] font-bold text-red-600">حذف</button>}
          </div>
          <input dir="ltr" className={inp + " text-[12px]"} value={value || ""} onChange={(e) => set(path, e.target.value)} placeholder="أو الصق رابط / مسار" />
        </div>
      </div>
      {err && <p className="mt-2 text-[12.5px] font-bold text-red-600">{err}</p>}
    </div>
  );
}

/* ---------------- الحقول ---------------- */
function Wrap({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12.5px] font-bold text-muted">{label}</span>
      {children}
    </label>
  );
}

function Leaf({ path, value }) {
  const { set, content } = useCtx();
  const key = path.at(-1);
  const onChange = (v) => set(path, v);
  const label = lab(key);

  if (typeof value === "boolean")
    return <label className="flex items-center gap-2.5 text-[14px] font-bold text-navy"><input type="checkbox" className="h-5 w-5 accent-[#e8801b]" checked={value} onChange={(e) => onChange(e.target.checked)} />{label}</label>;
  if (typeof value === "number")
    return <Wrap label={label}><input type="number" className={inp} value={value} onChange={(e) => onChange(Number(e.target.value))} /></Wrap>;
  if (MEDIA[key]) return <MediaField path={path} value={value} kind={MEDIA[key]} />;

  let opts = null;
  if (key === "tone") opts = path[0] === "works" ? [["blue", "أزرق"], ["amber", "كهرماني"], ["night", "ليلي"]] : [["blue", "أزرق"], ["orange", "برتقالي"]];
  if (key === "eyebrowTone") opts = [["blue", "أزرق"], ["orange", "برتقالي"]];
  if (key === "icon") opts = ICONS.map((i) => [i, i]);
  if (key === "ratio") opts = RATIOS.map((r) => [r, r]);
  if (key === "cat") opts = (content.works?.filters || []).filter((f) => f.id !== "all").map((f) => [f.id, f.label]);
  if (opts)
    return (
      <Wrap label={label}>
        <select className={inp} value={value} onChange={(e) => onChange(e.target.value)}>
          {!opts.some(([v]) => v === value) && <option value={value}>{value || "—"}</option>}
          {opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      </Wrap>
    );

  const dir = LTR.has(key) ? "ltr" : undefined;
  if (LONG.has(key) || String(value).length > 70)
    return <Wrap label={label}><textarea dir={dir} rows={Math.min(8, Math.max(3, Math.ceil(String(value).length / 60)))} className={inp} value={value} onChange={(e) => onChange(e.target.value)} /></Wrap>;
  return <Wrap label={label}><input dir={dir} className={inp} value={value} onChange={(e) => onChange(e.target.value)} /></Wrap>;
}

function Ctrls({ i, n, move, del, fixed }) {
  const b = (fn) => (e) => { e.preventDefault(); e.stopPropagation(); fn(); };
  return (
    <span className="flex shrink-0 gap-1.5">
      <button type="button" className={sbtn} disabled={i === 0} onClick={b(() => move(i, -1))} aria-label="فوق">▲</button>
      <button type="button" className={sbtn} disabled={i === n - 1} onClick={b(() => move(i, 1))} aria-label="تحت">▼</button>
      {!fixed && <button type="button" className={sbtn + " text-red-600"} onClick={b(() => confirm("متأكد إنك عايز تمسح العنصر ده؟") && del(i))} aria-label="حذف">✕</button>}
    </span>
  );
}

function List({ path, value }) {
  const { set, defaults } = useCtx();
  const fixed = FIXED.has(path.join("."));
  const tpl = getAt(defaults, path.map((p) => (typeof p === "number" ? 0 : p)))?.[0] ?? value[0];
  const isObj = tpl && typeof tpl === "object";
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= value.length) return; const a = [...value]; [a[i], a[j]] = [a[j], a[i]]; set(path, a); };
  const del = (i) => set(path, value.filter((_, x) => x !== i));
  const add = () => set(path, [...value, isObj ? blankOf(tpl) : ""]);

  return (
    <div>
      <div className="mb-2 text-[13px] font-extrabold text-navy">{lab(path.at(-1))}</div>
      <div className="grid gap-2.5">
        {value.map((it, i) =>
          typeof it === "object" && it ? (
            <details key={i} className="rounded-2xl border border-line bg-white open:shadow-card">
              <summary className="flex cursor-pointer items-center gap-2 p-3 text-[13.5px] font-bold text-navy">
                <span className="min-w-0 flex-1 truncate">{i + 1}. {itemTitle(it, i)}</span>
                <Ctrls i={i} n={value.length} move={move} del={del} fixed={fixed} />
              </summary>
              <div className="grid gap-4 border-t border-line p-4">
                {[...new Set([...(isObj ? Object.keys(tpl) : []), ...Object.keys(it)])].map((k) => <Node key={k} path={[...path, i, k]} value={it[k] ?? blankOf(tpl?.[k], k)} />)}
              </div>
            </details>
          ) : (
            <div key={i} className="flex items-center gap-2">
              <input className={inp} value={it} onChange={(e) => set([...path, i], e.target.value)} />
              <Ctrls i={i} n={value.length} move={move} del={del} fixed={fixed} />
            </div>
          )
        )}
      </div>
      {!fixed && <button type="button" onClick={add} className="mt-3 rounded-full border border-orange px-5 py-2 text-[13px] font-bold text-orange">+ إضافة</button>}
    </div>
  );
}

function Node({ path, value, top }) {
  const key = path.at(-1);
  if (key === "id" && !path.includes("filters")) return null;
  if (Array.isArray(value)) return <List path={path} value={value} />;
  if (value && typeof value === "object") {
    const kids = Object.keys(value).map((k) => <Node key={k} path={[...path, k]} value={value[k]} />);
    if (top) return <div className="grid gap-4">{kids}</div>;
    return (
      <fieldset className="rounded-2xl border border-line p-4">
        <legend className="px-2 text-[13px] font-extrabold text-navy">{lab(key)}</legend>
        <div className="grid gap-4">{kids}</div>
      </fieldset>
    );
  }
  return <Leaf path={path} value={value ?? ""} />;
}

export default function Editor({ tab, content, defaults, onChange }) {
  // functional update عشان الرفع (async) ميغطيش على تعديلات حصلت وقت الرفع
  const set = (path, val) =>
    onChange((prev) => {
      const next = structuredClone(prev);
      let o = next;
      path.slice(0, -1).forEach((k) => (o = o[k]));
      o[path.at(-1)] = val;
      return next;
    });
  return (
    <Ctx.Provider value={{ set, defaults, content }}>
      <Node path={[tab]} value={content[tab]} top />
    </Ctx.Provider>
  );
}
