import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO, SOCIALS } from "../data/content";
import { INTRO, PAGES, pageHref } from "../data/site";
import Logo from "./Logo";
import SocialIcon from "./SocialIcon";
import LineHoverLink from "./ui/line-hover-link";

const contact = (label) => CONTACT_INFO.find((c) => c.label === label);
const whatsapp = `https://wa.me/${contact("Phone").val.replace(/\D/g, "")}`;

// Same on every page: a closing invitation with the ways to start, then the links, all in one card.
export default function Footer() {
  return (
    <footer className="foot tone-dark">
      <div className="foot-sun" aria-hidden="true" />
      <div className="foot-in">
        <div className="foot-cta">
          <h2 className="foot-title">Let's build software that runs your business.</h2>
          <div className="foot-actions">
            <a className="pill-go" href={pageHref("contact")}>
              Start a project
              <span className="go" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </a>
            <a className="foot-ghost" href={whatsapp} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="foot-main">
          <div className="foot-brand">
            <a href="/" className="mark" aria-label="Shamroza Falak, home">
              <Logo />
            </a>
            <p className="muted">{INTRO.role} and founder of ProBusinessCloud.</p>
            <ul className="foot-social">
              {SOCIALS.map((s) => (
                <li key={s.key}>
                  <a href={s.link} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                    <SocialIcon name={s.key} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="foot-pages" aria-label="Footer">
            <p className="foot-label">Pages</p>
            <ul>
              {PAGES.map((p) => (
                <li key={p.id}>
                  <LineHoverLink href={p.href}>{p.label}</LineHoverLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="foot-contact">
            <p className="foot-label">Contact</p>
            <ul>
              <li>
                <LineHoverLink href={contact("Email").href}>{contact("Email").val}</LineHoverLink>
              </li>
              <li>
                <LineHoverLink href={contact("Phone").href}>{contact("Phone").val}</LineHoverLink>
              </li>
              <li className="muted">{contact("Location").val}</li>
            </ul>
          </div>
        </div>

        <div className="foot-bar">
          <span>© {new Date().getFullYear()} Shamroza Falak. All rights reserved.</span>
          <a href="#top" className="foot-top" aria-label="Back to top">
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
