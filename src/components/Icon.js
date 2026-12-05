const S = { fill: "none", stroke: "currentColor" };
const P = {
  menu: <path d="M5 7h14M5 12h10M5 17h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M19 12H5M11 6l-6 6 6 6" />,
  video: <><rect x="3" y="6" width="12.5" height="12" rx="2.5" /><path d="M15.5 10.500l5.500-3v9l-5.500-3" /></>,
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.500 0 2.100-1.100 1.700-2.200-.4-1.200.3-2.300 1.600-2.300H17a4 4 0 0 0 4-4C21 6.600 17 3 12 3z" /><path d="M7.500 11h.01M10 7.500h.01M14.500 7.500h.01" strokeWidth="2.400" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3.500 7.500l8.500 6 8.500-6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2" /></>,
  building: <path d="M6 21V4.500A1.500 1.500 0 0 1 7.500 3h9A1.500 1.500 0 0 1 18 4.500V21M3 21h18M9.500 7.500h1M13.500 7.500h1M9.500 11.500h1M13.500 11.500h1M10 21v-4h4v4" />,
  hand: <path d="M8 12V6.500a1.500 1.500 0 0 1 3 0V11M11 11V4.500a1.500 1.500 0 0 1 3 0V11M14 11V6a1.500 1.500 0 0 1 3 0v7.500c0 4-2.500 7-6 7-2.500 0-4-1.200-5.200-3L3.700 13.600a1.500 1.500 0 0 1 2.400-1.800L8 14" />,
  eye: <><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" /><circle cx="12" cy="12" r="2.800" /></>,
  bag: <><path d="M6 8h12l1 12H5L6 8z" /><path d="M9 8V6.500a3 3 0 0 1 6 0V8" /></>,
  share: <><circle cx="6" cy="12" r="2.500" /><circle cx="18" cy="6" r="2.500" /><circle cx="18" cy="18" r="2.500" /><path d="M8.200 10.800l7.600-3.600M8.200 13.200l7.600 3.600" /></>,
  play: <path d="M8 5.500v13l11-6.500z" fill="currentColor" stroke="none" />,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" strokeWidth="2.400" />,
  chevd: <path d="M6 9l6 6 6-6" />,
  whatsapp: <><path d="M3.500 20.500l1.300-4.200A8.500 8.500 0 1 1 8 19.300l-4.500 1.200z" /><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2-1-.8.800c-1-.4-2-1.400-2.400-2.400l.8-.8-1-2L9 8.500z" /></>,
  facebook: <path d="M13.500 21v-8h2.700l.5-3.300h-3.200V7.600c0-.9.400-1.600 1.700-1.600h1.600V3.100C16.300 3 15.400 3 14.400 3 12 3 10.300 4.500 10.300 7.200v2.500H7.600V13h2.700v8h3.200z" fill="currentColor" stroke="none" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5.500" /><circle cx="12" cy="12" r="4" /><path d="M17.200 6.800h.01" strokeWidth="2.400" /></>,
  tiktok: <path d="M16.500 3c.4 2.600 2 4.200 4.500 4.400v3.100c-1.600 0-3.100-.5-4.400-1.400v6.200a5.600 5.600 0 1 1-5.600-5.600c.3 0 .6 0 .9.100v3.200a2.500 2.500 0 1 0 1.600 2.300V3h3z" fill="currentColor" stroke="none" />,
  youtube: <path fillRule="evenodd" d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800C22 15.200 22 12 22 12s0-3.200-.4-4.800zM10 9.500v5l4.500-2.500L10 9.500z" fill="currentColor" stroke="none" />,
};
export default function Icon({ n, className = "h-5 w-5", ...p }) {
  return <svg viewBox="0 0 24 24" {...S} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...p}>{P[n]}</svg>;
}
