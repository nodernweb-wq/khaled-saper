import { getSite } from "@/lib/content";
import { exists } from "@/lib/assets";
import Img from "./Img";

export default async function Marquee() {
  const { marquee } = await getSite();
  // بنعرض بس البراندات اللي ليها لوجو أو اسم
  const items = marquee.items.filter((m) => exists(m.img) || m.label);
  if (!items.length) return null;
  return (
    <section aria-label={marquee.title} className="border-b border-line bg-band py-7 sm:py-9">
      <p className="text-center text-[13px] font-bold text-muted sm:text-[15px]">{marquee.title}</p>
      <div dir="ltr" className="marquee-wrap mt-4 overflow-hidden sm:mt-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 gap-2.5 pe-2.5 sm:gap-3.5 sm:pe-3.5" aria-hidden={k === 1 || undefined}>
              {[...items, ...items].map((m, i) => (
                <li key={i} className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-line bg-white shadow-card sm:h-[84px] sm:w-[84px] sm:rounded-[24px]" title={k === 0 ? m.label : undefined}>
                  {exists(m.img)
                    ? <Img src={m.img} alt={k === 0 ? m.label : ""} sizes="84px" fallback="none" className="object-contain p-2 sm:p-3" />
                    : <span className="px-1 text-center text-[10px] font-bold leading-tight text-navy sm:text-[12px]">{m.label}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
