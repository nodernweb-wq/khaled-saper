import { getSite } from "@/lib/content";
import Img from "./Img";

export default async function About() {
  const { about } = await getSite();
  return (
    <section id="about" aria-labelledby="about-h" className="wrap py-5">
      <div className="rounded-[36px] border border-line bg-band p-5 shadow-card sm:p-8 lg:grid lg:grid-cols-[320px_1fr] lg:items-center lg:gap-12 lg:p-12">
        <div className="relative mx-auto mt-4 aspect-square w-[190px] overflow-hidden rounded-[28px] border-[5px] border-white shadow-[0_14px_30px_-12px_rgba(11,31,79,.35)] sm:w-[240px] lg:mt-0 lg:w-full lg:max-w-[320px]">
          <Img src={about.image.src} alt={about.image.alt} sizes="(min-width:1024px) 320px, 240px" />
        </div>
        <div className="mt-8 lg:mt-0">
          <span className="inline-block rounded-full bg-tint px-3.5 py-1.5 text-[11.5px] font-bold text-navy sm:text-[13px]">{about.eyebrow}</span>
          <h2 id="about-h" className="sr-only">{about.title}</h2>
          <p className="mt-4 text-[13px] leading-[1.85] text-navy/85 sm:text-[15px] sm:leading-[2] lg:text-[17px]">{about.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
            {about.chips.map((c) => <li key={c} className="rounded-full bg-white px-4 py-2 text-[12px] sm:px-5 sm:py-2.5 sm:text-[13.5px] font-bold text-navy shadow-card">{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
