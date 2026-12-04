import { getSite } from "@/lib/content";
import { socialLink } from "@/lib/utils";

export default async function Social() {
  const { social, links } = await getSite();
  return (
    <section aria-labelledby="social-h" className="wrap pb-5">
      <div className="rounded-[28px] bg-soft px-5 py-7 text-center sm:px-10 sm:py-8">
        <h2 id="social-h" className="text-[19px] font-extrabold text-navy sm:text-3xl">{social.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-[13px] leading-[1.8] text-muted sm:text-[14.5px]">{social.text}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2.5 sm:mt-5 sm:gap-3">
          {social.chips.map((c) => (
            <li key={c.id}><a href={socialLink(links, c.id)} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center rounded-full bg-white px-5 text-[12.5px] sm:h-11 sm:px-6 sm:text-[14px] font-bold text-navy shadow-card transition hover:-translate-y-0.5">{c.label}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
