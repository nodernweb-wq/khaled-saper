import { getSite } from "@/lib/content";
import Head from "./Head";
import Img from "./Img";

export default async function Art() {
  const { art } = await getSite();
  return (
    <section id="art" aria-labelledby="art-h" className="border-y border-line bg-band py-14">
      <div className="wrap">
        <Head eyebrow={art.eyebrow} tone={art.eyebrowTone} title={art.title} id="art-h" center hideTitle={art.titleHidden} />
        <ul className="mt-8 grid grid-cols-2 items-start gap-3.5 lg:grid-cols-4 lg:gap-5">
          {art.items.map((a, i) => (
            <li key={i} className="rounded-[28px] bg-white p-2 shadow-card">
              <div className="relative w-full overflow-hidden rounded-[22px]" style={{ aspectRatio: a.ratio }}>
                <Img src={a.src} alt={a.alt} sizes="(min-width:1024px) 270px, 46vw" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
