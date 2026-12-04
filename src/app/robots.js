import site from "@/data/site";

export default function robots() {
  const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];
  const disallow = ["/dashboard", "/api/"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, ...ai.map((userAgent) => ({ userAgent, allow: ["/", "/llms.txt"], disallow }))],
    sitemap: `${site.url}/sitemap.xml`, host: site.url,
  };
}
