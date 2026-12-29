import { PHONE_DISPLAY, PHONE_TEL } from "../data";

const BAND_ITEMS = [
  "Residential projects",
  "Farm & rural property",
  "Site improvements",
];

export function Hero() {
  return (
    <>
      <section id="top" className="hero">
        <div className="inner">
          <div className="hero-copy">
            <p className="eyebrow">Excavation • Dirt work • Land improvement</p>
            <h1>
              Groundwork.
              <br />
              <span>Done right.</span>
            </h1>
            <p>
              H2 Bulldozing takes on excavation and earthwork projects of all kinds.
              Tell us what you need done and let&apos;s turn your plans into progress.
            </p>
            <div className="actions">
              <a href="#inquiry" className="btn">
                Request an Estimate
              </a>
              <a href={PHONE_TEL} className="btn secondary">
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
        <span className="illustrative">Illustrative project image</span>
      </section>
      <div className="band">
        <div className="inner">
          {BAND_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </>
  );
}
