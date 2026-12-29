import { useState } from "react";
import { FACEBOOK_URL, PHONE_DISPLAY, PHONE_TEL } from "../data";
import { Logo } from "./Logo";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Our process" },
  { href: FACEBOOK_URL, label: "Facebook", external: true },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="nav inner">
        <a href="#top" aria-label="H2 Bulldozing home">
          <Logo />
        </a>
        <nav className="desktop-nav">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn compact" href="#inquiry">
            Request an estimate
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        className={open ? "mobile-nav open" : "mobile-nav"}
      >
        <div className="inner">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {item.label}
            </a>
          ))}
          <a href={PHONE_TEL} onClick={() => setOpen(false)}>
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </nav>
    </header>
  );
}
