import { getSite } from "@/lib/content";
import { socialLink } from "@/lib/utils";

export default async function Footer() {
  const { footer, links, socials } = await getSite();
  return (
    <footer className="mt-4 border-t border-line bg-band px-5 py-10 text-center sm:py-12">
      <p className="text-[19px] font-extrabold text-navy sm:text-[22px]">{footer.name}</p>
      <p className="mt-2 text-[12px] text-muted sm:text-[14px]">{footer.text}</p>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13.5px] font-medium text-muted sm:text-[14.5px]">
        {socials.map((s, i) => (
          <li key={s.id} className="flex items-center gap-5">
            {i > 0 && <i className="h-1.5 w-1.5 bg-line" aria-hidden="true" />}
            <a href={socialLink(links, s.id)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-orange">{s.label}</a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[12px] text-muted sm:text-[13px]">{footer.copyright}</p>
    </footer>
  );
}
