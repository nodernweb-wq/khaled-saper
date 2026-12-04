const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

// المحفوظ في Firestore بيغطي على الافتراضي في site.js. الـ arrays بتتبدل كاملة.
export function deepMerge(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(over)) return over;
  if (isObj(base) && isObj(over)) {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = deepMerge(base[k], over[k]);
    return out;
  }
  return over;
}
