import { getSite } from "@/lib/content";

export default async function sitemap() {
  const s = await getSite();
  return [{ url: s.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
