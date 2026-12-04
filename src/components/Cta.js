import { getSite } from "@/lib/content";
import { socialLink, waLink } from "@/lib/utils";
import Icon from "./Icon";

export default async function Cta() {
  const { cta, links, socials } = await getSite();
  return (
    <section id="contact" aria-labelledby="cta-h" className="wrap py-14">
      <div className="cta-bg mx-auto max-w-3xl rounded-[28px] px-5 py-8 text-center sm:rounded-[36px] sm:px-12 sm:py-14 shadow-[0_30px_60px_-30px_rgba(11,31,79,.6)] sm:px-12 sm:py-14">
        <h2 id="cta-h" className="text-[24px] font-extrabold leading-snug text-white sm:text-4xl">{cta.title}</h2>
        <p className="mx-auto mt-3 max-w-md text-[14px] leading-[1.8] text-white/85 sm:mt-4 sm:text-[16px]">{cta.text}</p>
        <a href={waLink(links)} rel="noopener" className="mt-6 flex h-[52px] items-center justify-center gap-3 rounded-full bg-wa text-[15px] sm:h-14 sm:text-[17px] font-extrabold text-white transition hover:brightness-110 active:scale-[.98]">
          {cta.button}<Icon n="whatsapp" className="h-6 w-6" />
        </a>
        <ul className="mt-5 flex justify-center gap-3">
          {socials.map((s) => (
            <li key={s.id}><a href={socialLink(links, s.id)} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 sm:h-12 sm:w-12 bg-white/10 text-white transition hover:bg-white/20"><Icon n={s.icon} className="h-5 w-5" /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
