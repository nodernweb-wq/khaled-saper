import { getSite } from "@/lib/content";

// ملخص نصي للـ AI assistants / answer engines (GEO).
export async function GET() {
  const s = await getSite();
  const t = [
    `# ${s.person.name} – ${s.person.jobTitle} (${s.seo.countryName})`, `> ${s.seo.description}`, "", `Website: ${s.url}`, "",
    "## عني", s.about.text, "", "## الأرقام", ...s.stats.items.map((x) => `- ${x.label}: ${x.value}`), "",
    "## الخدمات", ...s.services.items.map((x) => `- ${x.title}: ${x.text}`), "",
    "## طريقة التعاون", ...s.steps.items.map((x, i) => `${i + 1}. ${x.title}`),
  ].join("\n");
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
