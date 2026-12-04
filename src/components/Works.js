"use client";
import { useState } from "react";
import Icon from "./Icon";

const TONE = {
  amber: "bg-[radial-gradient(70%_45%_at_50%_30%,rgba(232,128,27,.28),transparent),linear-gradient(180deg,#0f2150,#04070f)]",
  blue: "bg-[radial-gradient(70%_45%_at_50%_30%,rgba(60,110,220,.35),transparent),linear-gradient(180deg,#0e2352,#04070f)]",
  night: "bg-[radial-gradient(70%_45%_at_50%_30%,rgba(232,128,27,.18),transparent),linear-gradient(180deg,#0b1a40,#04070f)]",
};

export default function Works({ covers, data, ui }) {
  const [f, setF] = useState("all");
  const [all, setAll] = useState(false);
  const [playing, setPlaying] = useState(null);
  const list = data.items.filter((w) => f === "all" || w.cat === f);
  const shown = all ? list : list.slice(0, data.initial);

  return (
    <>
      <div role="tablist" aria-label={ui.filters} className="no-scrollbar -mx-5 mt-6 flex gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
        {data.filters.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={f === t.id} onClick={() => { setF(t.id); setAll(false); setPlaying(null); }}
            className={`h-[34px] shrink-0 rounded-full border px-5 text-[12.5px] sm:h-11 sm:px-6 sm:text-[14px] font-bold transition active:scale-95 ${f === t.id ? "border-orange bg-orange text-white shadow-btn" : "border-line bg-white text-navy hover:border-orange/50"}`}>
            {t.label}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
        {shown.map((w) => {
          const isPlay = playing === w.id && w.video;
          const cls = `relative block aspect-[9/15.6] w-full overflow-hidden rounded-[28px] ${TONE[w.tone] || TONE.night} text-start`;
          const inner = isPlay ? (
            <video src={w.video} controls autoPlay playsInline preload="none" className="absolute inset-0 z-10 h-full w-full bg-black object-cover" />
          ) : (
            <>
              {covers[w.id]}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="absolute end-3 top-3 rounded-full border border-white/15 bg-[#070d1c]/80 px-3 py-1 text-[11px] font-bold text-white sm:px-3.5 sm:py-1.5 sm:text-[12px]">{w.badge}</span>
              <span className="absolute left-1/2 top-[45%] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ececf0] text-orange transition duration-300 group-hover:scale-110"><Icon n="play" className="h-[18px] w-[18px]" /></span>
              <div className="absolute inset-x-3.5 bottom-4">
                <h3 className="text-[13.5px] font-extrabold leading-snug text-white sm:text-[15px]">{w.title}</h3>
                {w.sub && <p className="mt-1 text-[11px] leading-snug text-white/60 sm:text-[12.5px]">{w.sub}</p>}
              </div>
            </>
          );
          return (
            <li key={`${f}-${w.id}`} className="group">
              {w.video ? <button type="button" aria-label={`${ui.play} ${w.title}`} onClick={() => setPlaying(w.id)} className={cls}>{inner}</button>
                : w.href ? <a href={w.href} target="_blank" rel="noopener noreferrer" aria-label={`${ui.watch} ${w.title}`} className={cls}>{inner}</a>
                : <div className={cls}>{inner}</div>}
            </li>
          );
        })}
      </ul>

      {!all && list.length > data.initial && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setAll(true)} className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-8 text-[14px] font-bold text-orange transition hover:-translate-y-0.5 active:scale-95">
            {ui.more}<Icon n="chevd" className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
