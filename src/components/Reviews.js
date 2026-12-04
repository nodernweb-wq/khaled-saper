import { getSite } from "@/lib/content";
import Head from "./Head";
import Img from "./Img";
import Icon from "./Icon";

export default async function Reviews() {
  const { reviews, ui } = await getSite();
  if (!reviews.items.length) return null;
  return (
    <section id="reviews" aria-labelledby="rev-h" className="py-14">
      <div className="wrap"><Head eyebrow={reviews.eyebrow} tone={reviews.eyebrowTone} title={reviews.title} id="rev-h" /></div>
      <ul className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 sm:px-8 lg:mx-auto lg:max-w-[1120px] lg:overflow-visible">
        {reviews.items.map((r, i) => (
          <li key={i} className="relative aspect-[9/16.5] w-[64%] shrink-0 snap-start overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#101a33,#04060c)] sm:w-[260px] lg:w-auto lg:flex-1">
            {r.video
              ? <video src={r.video} poster={r.image || undefined} controls playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
              : <Img src={r.image} alt={r.alt} sizes="(min-width:1024px) 360px, 64vw" fallback="none" />}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between">
              <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-bold text-white sm:px-3.5 sm:text-[12.5px]">{r.badge} {r.emoji}</span>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-wa sm:h-8 sm:w-8 text-white" title={ui.verified}><Icon n="check" className="h-4 w-4" /></span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
