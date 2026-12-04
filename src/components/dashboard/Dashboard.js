"use client";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { authFetch, getAuthInstance } from "@/lib/firebaseClient";
import Editor, { TABS } from "./Editor";

const fmt = (b) => (b >= 1e9 ? `${(b / 1e9).toFixed(2)} GB` : `${(b / 1e6).toFixed(1)} MB`);
const inp = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] text-navy outline-none focus:border-orange";

function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function go(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    try { await signInWithEmailAndPassword(getAuthInstance(), email.trim(), pass); }
    catch { setErr("الإيميل أو الباسورد غلط"); }
    setBusy(false);
  }
  return (
    <main className="grid min-h-svh place-items-center bg-band px-5">
      <form onSubmit={go} className="w-full max-w-sm rounded-[28px] border border-line bg-white p-7 shadow-card">
        <h1 className="text-2xl font-extrabold text-navy">لوحة التحكم</h1>
        <p className="mt-1 text-[13px] text-muted">سجّل دخول عشان تعدّل محتوى الموقع</p>
        <div className="mt-6 grid gap-3">
          <input className={inp} dir="ltr" type="email" placeholder="الإيميل" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
          <input className={inp} dir="ltr" type="password" placeholder="الباسورد" value={pass} onChange={(e) => setPass(e.target.value)} required autoComplete="current-password" />
        </div>
        {err && <p className="mt-3 text-[13px] font-bold text-red-600">{err}</p>}
        <button disabled={busy} className="btn mt-5 w-full bg-orange text-white shadow-btn disabled:opacity-60">{busy ? "جاري الدخول..." : "دخول"}</button>
      </form>
    </main>
  );
}

export default function Dashboard() {
  const [user, setUser] = useState(undefined);
  const [content, setContent] = useState(null);
  const [defaults, setDefaults] = useState(null);
  const [saved, setSaved] = useState("");
  const [tab, setTab] = useState("hero");
  const [usage, setUsage] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => onAuthStateChanged(getAuthInstance(), setUser), []);

  useEffect(() => {
    if (!user) { setContent(null); return; }
    (async () => {
      try {
        const [a, b] = await Promise.all([authFetch("/api/site"), authFetch("/api/storage")]);
        setContent(a.content); setDefaults(a.defaults); setSaved(JSON.stringify(a.content)); setUsage(b);
      } catch (e) { setMsg({ err: e.message }); }
    })();
  }, [user]);

  const dirty = content && JSON.stringify(content) !== saved;
  useEffect(() => {
    const h = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  async function save() {
    setBusy(true); setMsg(null);
    try {
      const r = await authFetch("/api/site", { method: "POST", body: JSON.stringify({ content }) });
      setSaved(JSON.stringify(content));
      setUsage(await authFetch("/api/storage"));
      setMsg({ ok: `اتحفظ واتحدّث الموقع ✓${r.deleted ? ` (اتمسح ${r.deleted} ملف مش مستخدم)` : ""}` });
    } catch (e) { setMsg({ err: e.message }); }
    setBusy(false);
  }

  if (user === undefined) return <main className="grid min-h-svh place-items-center text-muted">جاري التحميل...</main>;
  if (!user) return <Login />;

  const tabs = content ? Object.keys(TABS).filter((k) => content[k] !== undefined) : [];
  const pct = usage ? Math.min(100, (usage.used / usage.max) * 100) : 0;

  return (
    <div className="min-h-svh bg-band pb-24">
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
          <div className="flex items-center gap-4">
            <span className="text-[18px] font-extrabold text-navy">لوحة التحكم</span>
            {usage && (
              <div className="hidden w-44 sm:block" title={`${usage.count} ملف`}>
                <div className="flex justify-between text-[11px] font-bold text-muted"><span>المساحة</span><span dir="ltr">{fmt(usage.used)} / {fmt(usage.max)}</span></div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line"><div className={`h-full ${pct > 85 ? "bg-red-500" : "bg-orange"}`} style={{ width: `${pct}%` }} /></div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-navy">عرض الموقع</a>
            <button onClick={() => signOut(getAuthInstance())} className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-navy">خروج</button>
            <button onClick={save} disabled={!dirty || busy} className="rounded-full bg-orange px-6 py-2 text-[13px] font-extrabold text-white shadow-btn disabled:opacity-50">{busy ? "جاري الحفظ..." : dirty ? "حفظ التعديلات" : "محفوظ"}</button>
          </div>
        </div>
      </header>

      <div className="wrap pt-5">
        {msg && <p className={`mb-4 rounded-2xl px-4 py-3 text-[13.5px] font-bold ${msg.err ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>{msg.err || msg.ok}</p>}
        {!content ? (
          !msg && <p className="text-muted">جاري تحميل المحتوى...</p>
        ) : (
          <>
            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:px-0">
              {tabs.map((k) => (
                <button key={k} onClick={() => setTab(k)} className={`h-10 shrink-0 rounded-full border px-5 text-[13px] font-bold transition ${tab === k ? "border-orange bg-orange text-white" : "border-line bg-white text-navy"}`}>{TABS[k]}</button>
              ))}
            </div>
            <div className="mt-3 rounded-[28px] border border-line bg-white p-4 shadow-card sm:p-6">
              <Editor key={tab} tab={tab} content={content} defaults={defaults} onChange={setContent} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
