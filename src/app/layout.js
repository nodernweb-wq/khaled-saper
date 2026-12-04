import localFont from "next/font/local";
import "./globals.css";
import { getSite } from "@/lib/content";
import { buildMetadata, jsonLd } from "@/lib/seo";
import site from "@/data/site";

const ar = localFont({ src: "../fonts/cairo-arabic.woff2", weight: "200 1000", variable: "--f-ar", display: "swap", adjustFontFallback: false });
const lat = localFont({ src: "../fonts/cairo-latin.woff2", weight: "200 1000", variable: "--f-lat", display: "swap", adjustFontFallback: false });

export async function generateMetadata() {
  return buildMetadata(await getSite());
}
export const viewport = { themeColor: site.themeColor, width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }) {
  const s = await getSite();
  return (
    <html lang={s.lang} dir={s.dir} className={`${ar.variable} ${lat.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(s)).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
