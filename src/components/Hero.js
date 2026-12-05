import { getSite } from "@/lib/content";
import { waLink } from "@/lib/utils";
import Img from "./Img";
import Icon from "./Icon";

export default async function Hero() {
  const { hero, links } = await getSite();
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy">
      <div className="absolute inset-0 overflow-hidden lg:end-0 lg:start-auto lg:w-[54%]">
        <Img src={hero.image.src} alt={hero.image.alt} priority sizes="(min-width:1024px) 54vw, 100vw" quality={75} className="hero-img object-[62%_22%]" fallback="none" />
        <div className="hero-fade absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1120px] flex-col justify-end px-5 sm:px-8 lg:min-h-[min(100svh,860px)] lg:justify-center lg:pt-24">
        <div className="hero-card rounded-[24px] bg-[#eceef3]/95 p-3.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] sm:p-5 lg:max-w-[460px] lg:p-6">
          <p style={{ "--d": ".25s" }} className="hero-rise text-[10.5px] font-bold leading-relaxed text-orange sm:text-[12px]">{hero.eyebrow}</p>
          <h1 style={{ "--d": ".32s" }} className="hero-rise-t mt-1.5 text-[clamp(1.05rem,4.8vw,1.2rem)] font-extrabold leading-[1.35] text-navy sm:text-[1.6rem] lg:text-[1.9rem] lg:leading-[1.3]">{hero.title}</h1>
          <p style={{ "--d": ".4s" }} className="hero-rise mt-2 text-[12px] leading-[1.8] text-muted sm:text-[13px] lg:text-[14px]">{hero.text}</p>
          <div className="mt-3.5 grid grid-cols-[1.1fr_1fr] gap-2.5">
            <a style={{ "--d": ".5s" }} href={waLink(links, hero.primary.message)} rel="noopener" className="hero-rise hero-btn btn min-h-[46px] rounded-2xl text-[12.5px] sm:text-[13.5px] bg-orange text-white shadow-btn hover:bg-orange-d">
              <span className="text-center leading-tight">{hero.primary.label}</span><Icon n="arrow" className="h-4 w-4 shrink-0" />
            </a>
            <a style={{ "--d": ".58s" }} href={hero.secondary.href} className="hero-rise hero-btn btn min-h-[46px] rounded-2xl text-[12.5px] sm:text-[13.5px] bg-white text-navy hover:bg-white/80">{hero.secondary.label}</a>
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-4 gap-2 border-t border-white/15 pb-6 pt-4 sm:mt-6 sm:pb-7 sm:pt-5 lg:max-w-[460px]">
          {hero.quick.map((q, i) => (
            <li key={q.label} style={{ "--d": `${0.65 + i * 0.07}s` }} className="hero-pop">
              <a href={q.href} className="group flex flex-col items-center gap-1.5 text-[11.5px] font-medium text-white/85 sm:gap-2 sm:text-[14px]">
                <span className="hero-chip grid h-10 w-10 place-items-center rounded-full bg-[#2c4080]/70 sm:h-14 sm:w-14 text-white group-hover:bg-[#2c4080]"><Icon n={q.icon} className="h-[18px] w-[18px] sm:h-6 sm:w-6" /></span>
                {q.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}