import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PAGES, pageHref } from "../data/site";
import Logo from "./Logo";
import LineHoverLink from "./ui/line-hover-link";

// Site header, dark so it runs straight into the hero card. `current` is the id of the page being
// shown; its link gets aria-current="page".
export default function NavPill({ current }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = PAGES.filter((p) => p.id !== "home" && p.id !== "contact");

  // Past the top of the page the bar lifts off into a floating pill.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the phone menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`bar tone-dark${scrolled && !open ? " is-floating" : ""}`}>
      <div className="wrap bar-in">
        <a href="/" className="mark" aria-current={current === "home" ? "page" : undefined} aria-label="Shamroza Falak, home">
          <Logo />
        </a>

        <nav aria-label="Main" className="bar-nav">
          <ul className="links">
            {links.map((p) => (
              <li key={p.id}>
                <LineHoverLink href={p.href} aria-current={current === p.id ? "page" : undefined}>
                  {p.label}
                </LineHoverLink>
              </li>
            ))}
          </ul>
        </nav>

        <a href={pageHref("contact")} className="pill-go bar-cta" aria-current={current === "contact" ? "page" : undefined}>
          Get in touch
          <span className="go" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </a>

        <button type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu-panel" onClick={() => setOpen((v) => !v)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav id="menu-panel" className="wrap menu-panel" aria-label="Main (mobile)">
          {PAGES.map((p) => (
            <a key={p.id} href={p.href} aria-current={current === p.id ? "page" : undefined}>
              {p.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
