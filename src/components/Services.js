import { getSite } from "@/lib/content";
import Head from "./Head";
import Icon from "./Icon";

const TONE = { blue: "bg-tint text-navy", orange: "bg-soft text-orange" };

export default async function Services() {
  const { services } = await getSite();
  return (
    <section id="services" aria-labelledby="srv-h" className="wrap py-14">
      <Head eyebrow={services.eyebrow} tone={services.eyebrowTone} title={services.title} id="srv-h" />
      <ul className="mt-7 grid gap-3.5 md:grid-cols-2 lg:grid-cols-4">
        {services.items.map((s) => (
          <li key={s.title} className="flex items-start gap-4 rounded-3xl border border-line bg-white p-4 shadow-card transition sm:p-5 duration-300 hover:-translate-y-1 lg:flex-col">
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl sm:h-[60px] sm:w-[60px] sm:rounded-[20px] ${TONE[s.tone]}`}><Icon n={s.icon} className="h-6 w-6" /></span>
            <div>
              <h3 className="text-[16px] font-extrabold leading-tight text-navy sm:text-[18px]">{s.title}</h3>
              <p className="mt-2 text-[12.5px] leading-[1.75] text-muted sm:text-[14px]">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
