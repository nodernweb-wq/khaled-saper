import { getSite } from "@/lib/content";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Social from "@/components/Social";
import About from "@/components/About";
import WorksSection from "@/components/WorksSection";
import Art from "@/components/Art";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import Reviews from "@/components/Reviews";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

const MAP = { hero: Hero, marquee: Marquee, stats: Stats, social: Social, about: About, works: WorksSection, art: Art, services: Services, steps: Steps, reviews: Reviews, cta: Cta };

export default async function Page() {
  const s = await getSite();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:font-bold">{s.ui.skip}</a>
      <Nav logo={s.header.logo} nav={s.header.nav} ui={{ mainNav: s.ui.mainNav, menu: s.ui.menu, closeMenu: s.ui.closeMenu }} />
      <main id="main">{s.sections.filter((x) => x.on && MAP[x.id]).map((x) => { const C = MAP[x.id]; return <C key={x.id} />; })}</main>
      <Footer />
    </>
  );
}
