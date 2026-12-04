"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function Nav({ logo, nav, ui }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let last = false;
    const on = () => {
      const v = window.scrollY > 24;
      if (v !== last) {
        last = v;
        setSolid(v);
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 lg:bg-white/95 lg:shadow-[0_1px_0_#e2e8f0] lg:backdrop-blur-md ${solid || open ? "bg-white/95 shadow-[0_1px_0_#e2e8f0] backdrop-blur-md" : "bg-transparent"}`}
    >
      <div className="wrap flex h-[68px] items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[20px] font-extrabold text-navy sm:text-[22px]"
        >
          <i
            className="h-2.5 w-2.5 rounded-full bg-orange"
            // aria-hidden="true"
          />
          {logo}
        </a>
        <nav
          aria-label={ui.mainNav}
          className="hidden items-center gap-8 lg:flex"
        >
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[15px] font-bold text-navy/80 transition-colors hover:text-orange"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? ui.closeMenu : ui.menu}
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center rounded-full bg-[#f1f2f6] text-navy shadow-card transition active:scale-90 lg:hidden"
        >
          <Icon n={open ? "close" : "menu"} />
        </button>
      </div>
      <div
        id="menu"
        hidden={!open}
        className="border-t border-line bg-white lg:hidden"
      >
        <nav aria-label={ui.mainNav} className="wrap flex flex-col py-2">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/70 py-3.5 text-[17px] font-bold text-navy last:border-0"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
