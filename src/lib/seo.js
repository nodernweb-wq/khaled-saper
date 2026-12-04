import { abs } from "./utils";

export function buildMetadata(s) {
  const og = s.seo.ogImage ? [{ url: s.seo.ogImage, alt: s.seo.title }] : undefined;
  return {
    metadataBase: new URL(s.url),
    title: { absolute: s.seo.title },
    description: s.seo.description,
    keywords: s.seo.keywords,
    authors: [{ name: s.person.name }],
    alternates: { canonical: "/" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { type: "website", url: s.url, siteName: s.person.name, title: s.seo.title, description: s.seo.description, locale: s.locale, images: og },
    twitter: { card: og ? "summary_large_image" : "summary", title: s.seo.title, description: s.seo.description, images: og ? [s.seo.ogImage] : undefined },
    other: { "geo.region": s.seo.country, "geo.placename": s.seo.countryName },
    verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
    formatDetection: { telephone: false },
  };
}

export function jsonLd(s) {
  const a = (p) => abs(s.url, p);
  const sameAs = ["instagram", "facebook", "tiktok", "youtube"].map((k) => s.links[k]).filter((u) => u && u.length > 32);
  const person = { "@type": "Person", "@id": `${s.url}/#person`, name: s.person.name, jobTitle: s.person.jobTitle, url: s.url, image: a(s.hero.image.src), worksFor: { "@id": `${s.url}/#business` }, sameAs, knowsAbout: ["تصوير الفيديو", "الريلز", "تسويق الكافيهات والمطاعم", "الفن التشكيلي"] };
  const business = {
    "@type": ["ProfessionalService", "LocalBusiness"], "@id": `${s.url}/#business`, name: s.person.company, url: s.url, description: s.seo.description,
    image: a(s.hero.image.src), address: { "@type": "PostalAddress", addressCountry: s.seo.country }, areaServed: { "@type": "Country", name: s.seo.countryName },
    founder: { "@id": `${s.url}/#person` }, sameAs, inLanguage: s.lang, telephone: s.links.whatsapp ? `+${s.links.whatsapp}` : undefined,
    hasOfferCatalog: { "@type": "OfferCatalog", name: s.services.title, itemListElement: s.services.items.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.text } })) },
  };
  const videos = s.works.items.filter((w) => w.video && w.cover).map((w) => ({ "@type": "VideoObject", name: w.title, description: w.sub || w.title, thumbnailUrl: a(w.cover), contentUrl: a(w.video), uploadDate: "2025-01-01" }));
  return { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", "@id": `${s.url}/#website`, url: s.url, name: s.person.name, inLanguage: s.lang }, person, business, ...videos] };
}
