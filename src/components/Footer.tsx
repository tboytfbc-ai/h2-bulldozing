import { FACEBOOK_URL, PHONE_DISPLAY, PHONE_TEL } from "../data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer>
      <div className="inner foot">
        <a href="#top" aria-label="H2 Bulldozing home">
          <Logo />
        </a>
        <div className="foot-meta">
          <a className="foot-phone" href={PHONE_TEL}>
            {PHONE_DISPLAY}
          </a>
          <p>Central Missouri — Laclede County, Richland, Lebanon, and surrounding areas.</p>
          <p>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Find us on Facebook
            </a>
          </p>
          <p>© 2026 H2 Bulldozing. A Holt Farms company.</p>
        </div>
      </div>
    </footer>
  );
}
