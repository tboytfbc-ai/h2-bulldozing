import { PHONE_DISPLAY, PHONE_TEL } from "../data";

const PILLS = ["Residential projects", "Farm & rural property", "Site improvements"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-charcoal text-paper"
    >
      <div className="pointer-events-none absolute inset-0 topo-grid" />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M0 520 C180 470 260 560 420 500 C580 440 640 560 820 510 C980 468 1080 540 1200 500"
          fill="none"
          stroke="#D99A26"
          strokeWidth="1.4"
        />
        <path
          d="M0 470 C160 430 280 510 430 455 C590 396 670 500 840 450 C1000 406 1100 470 1200 440"
          fill="none"
          stroke="#EAB308"
          strokeWidth="1.1"
          opacity="0.7"
        />
        <path
          d="M0 580 C200 540 300 620 470 560 C640 500 720 610 900 560 C1040 522 1120 580 1200 555"
          fill="none"
          stroke="#F8F7F4"
          strokeWidth="1"
          opacity="0.35"
        />
        <path
          d="M80 180 L220 140 L360 190 L500 120 L680 175 L860 110 L1040 160"
          fill="none"
          stroke="#F8F7F4"
          strokeWidth="1"
          opacity="0.18"
        />
        <circle cx="980" cy="210" r="90" fill="none" stroke="#D99A26" strokeWidth="1" opacity="0.35" />
        <circle cx="980" cy="210" r="150" fill="none" stroke="#F8F7F4" strokeWidth="1" opacity="0.12" />
      </svg>
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.28em] text-amber">
            Excavation • Dirt work • Land improvement
          </p>
          <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Groundwork. Done right.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80">
            H2 Bulldozing takes on excavation and earthwork projects of all kinds.
            Tell us what you need done and let&apos;s turn your plans into progress.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {PILLS.map((pill) => (
              <li
                key={pill}
                className="rounded-full border border-amber/40 bg-white/5 px-3 py-1 text-sm font-semibold text-paper"
              >
                {pill}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#inquiry"
              className="inline-flex items-center justify-center rounded-sm bg-amber px-6 py-3.5 text-base font-bold text-charcoal hover:bg-gold"
            >
              Request an Estimate
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center rounded-sm border border-white/40 px-6 py-3.5 text-base font-bold text-paper hover:border-amber hover:text-amber"
            >
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <aside className="rounded-md border border-white/10 bg-slate/80 p-6 shadow-2xl">
          <p className="font-display text-sm uppercase tracking-[0.22em] text-amber">
            Central Missouri
          </p>
          <h2 className="mt-2 font-display text-3xl uppercase">A Holt Farms Company</h2>
          <p className="mt-3 text-paper/75">
            Serving Laclede County, Richland, Lebanon, and surrounding areas.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="font-semibold uppercase tracking-wide text-paper/50">Phone</dt>
              <dd>
                <a href={PHONE_TEL} className="text-lg font-bold text-amber hover:text-gold">
                  {PHONE_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase tracking-wide text-paper/50">Work</dt>
              <dd>Excavation, dirt work, and land improvement</dd>
            </div>
          </dl>
          <p className="mt-6 border-t border-white/10 pt-4 text-xs uppercase tracking-wide text-paper/45">
            Illustrative topographic line art — not a project photograph
          </p>
        </aside>
      </div>
    </section>
  );
}
