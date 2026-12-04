import { getSite } from "@/lib/content";
import Head from "./Head";

export default async function Steps() {
  const { steps } = await getSite();
  return (
    <section id="steps" aria-labelledby="stp-h" className="border-y border-line bg-band py-14">
      <div className="wrap">
        <Head eyebrow={steps.eyebrow} tone={steps.eyebrowTone} title={steps.title} id="stp-h" center />
        <ol className="mt-8 grid gap-3.5 lg:grid-cols-4">
          {steps.items.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-line bg-white p-4 shadow-card sm:p-5">
              <span className={`grid h-10 w-10 place-items-center rounded-full text-[15px] font-extrabold text-white ${i % 2 ? "bg-orange" : "bg-navy"}`}>{i + 1}</span>
              <h3 className="mt-5 text-[15.5px] font-extrabold sm:mt-6 sm:text-[17px] leading-snug text-navy">{s.title}</h3>
              <p className="mt-2.5 text-[12px] leading-[1.75] sm:text-[13.5px] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
