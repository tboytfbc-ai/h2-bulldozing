import { useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL } from "../data";
import { Logo } from "./Logo";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#inquiry", label: "Estimate" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-charcoal/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-amber focus:px-3 focus:py-2 focus:text-charcoal"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-3 rounded-md bg-paper px-2 py-1.5">
          <Logo className="h-12 w-auto sm:h-14" />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-semibold tracking-wide text-paper/80 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-amber">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="inline-flex rounded-sm bg-amber px-3 py-2 text-sm font-bold text-charcoal hover:bg-gold sm:px-4"
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-paper md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="text-xl leading-none">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-slate px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3 text-paper">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-1 font-semibold hover:text-amber"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={PHONE_TEL} className="font-bold text-amber">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
