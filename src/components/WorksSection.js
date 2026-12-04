import { getSite } from "@/lib/content";
import Head from "./Head";
import Img from "./Img";
import Works from "./Works";

export default async function WorksSection() {
  const { works, ui } = await getSite();
  // الصور بتتعمل على السيرفر (next/image) وبتتبعت للكلاينت كـ JSX جاهز
  const covers = Object.fromEntries(works.items.map((w) => [w.id, <Img key={w.id} src={w.cover} sizes="(min-width:1024px) 270px, 46vw" fallback="none" />]));
  return (
    <section id="works" aria-labelledby="works-h" className="wrap py-14">
      <Head eyebrow={works.eyebrow} tone={works.eyebrowTone} title={works.title} id="works-h" />
      <Works covers={covers} data={works} ui={ui} />
    </section>
  );
}
