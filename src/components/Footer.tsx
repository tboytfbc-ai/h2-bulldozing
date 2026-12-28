import { FACEBOOK_URL, PHONE_DISPLAY, PHONE_TEL } from "../data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-md bg-paper px-2 py-1.5">
            <Logo className="h-14 w-auto" />
          </div>
          <div>
            <p className="font-display text-xl uppercase tracking-wide">H2 Bulldozing</p>
            <p className="text-sm text-paper/70">A Holt Farms Company</p>
          </div>
        </div>
        <div className="text-sm text-paper/80">
          <p>
            <a href={PHONE_TEL} className="text-lg font-bold text-amber hover:text-gold">
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="mt-1">Central Missouri — Laclede County, Richland, Lebanon, and surrounding areas.</p>
          <p className="mt-2">
            <a
              href={FACEBOOK_URL}
              className="font-semibold text-paper hover:text-amber"
              rel="noreferrer"
              target="_blank"
            >
              Facebook
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-paper/60 sm:px-6">
          © 2026 H2 Bulldozing. A Holt Farms company.
        </p>
      </div>
    </footer>
  );
}
