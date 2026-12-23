import { useEffect, useState } from "react";
import { doctorData } from "../data/doctorData";

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#home" onClick={closeMenu}>
          <span className="navbar__mark">AM</span>
          <span>
            <strong>{doctorData.shortName}</strong>
            <small>{doctorData.locationLabel}</small>
          </span>
        </a>

        <nav className={`navbar__nav ${open ? "is-open" : ""}`} aria-label="Primary">
          {doctorData.navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="btn btn--gold navbar__call-mobile" href={doctorData.phoneHref} onClick={closeMenu}>
            Call now ↗
          </a>
        </nav>

        <div className="navbar__actions">
          <a className="navbar__phone" href={doctorData.phoneHref} aria-label="Call the clinic">
            Call
          </a>
          <a className="btn btn--gold" href={doctorData.phoneHref}>
            Call now ↗
          </a>
          <button
            className={`navbar__toggle ${open ? "is-open" : ""}`}
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
