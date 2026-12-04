import { getSite } from "@/lib/content";
import Icon from "./Icon";

const TONE = { blue: "bg-tint text-navy", orange: "bg-soft text-orange" };

export default async function Stats() {
  const { stats } = await getSite();
  return (
    <section aria-label={stats.title} className="wrap py-10 sm:py-12">
      <ul className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-5">
        {stats.items.map((s) => (
          <li key={s.label} className={`rounded-3xl border border-line bg-white p-4 shadow-card sm:p-5 ${s.wide ? "col-span-2 lg:col-span-1" : ""}`}>
            <span className={`grid h-10 w-10 place-items-center rounded-full sm:h-11 sm:w-11 ${TONE[s.tone]}`}><Icon n={s.icon} className="h-5 w-5" /></span>
            <p className="mt-5 text-[24px] font-extrabold leading-none text-navy sm:mt-6 sm:text-[26px]"><bdi dir="auto">{s.value}</bdi></p>
            <p className="mt-2.5 text-[12px] text-muted sm:text-[13.5px]">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
