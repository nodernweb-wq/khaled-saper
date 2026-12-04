import { getSite } from "@/lib/content";

export default async function manifest() {
  const s = await getSite();
  return {
    name: s.person.name, short_name: s.person.name, description: s.seo.description, lang: s.lang, dir: s.dir,
    start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: s.themeColor,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
