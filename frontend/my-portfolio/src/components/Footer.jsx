import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import Reveal from "./Reveal";
import { CONTACT_INFO, NAV_LINKS, SOCIALS } from "../data/content";

const contact = (label) => CONTACT_INFO.find((c) => c.label === label);
const email = contact("Email");
const phone = contact("Phone");
const location = contact("Location");

// Pakistan has a single time zone, so the clock shows Shamroza's local time for clients abroad.
const formatLocalTime = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date());

function LocalTime() {
  const [time, setTime] = useState(formatLocalTime);
  useEffect(() => {
    const id = setInterval(() => setTime(formatLocalTime()), 30_000);
    return () => clearInterval(id);
  }, []);
  return <time>{time} PKT</time>;
}

// Scales the closing wordmark so it spans the page width exactly.
function useFitWidth(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const w = el.getBoundingClientRect().width;
      if (w) el.style.fontSize = `${(100 * document.documentElement.clientWidth * 0.94) / w}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [ref]);
}

// `base` is "/" on other pages, so sitemap links lead back to the home page.
export default function Footer({ base = "" }) {
  const bigRef = useRef(null);
  useFitWidth(bigRef);

  return (
    <footer className="site-foot">
      <div className="wrap foot-grid">
        <Reveal className="foot-brand">
          <p className="foot-name">Shamroza Falak</p>
          <p className="foot-bio">
            MERN Stack &amp; GoHighLevel developer building production web apps, integrations and automations.
          </p>
          <p className="foot-status">Available for new projects</p>
        </Reveal>

        <Reveal className="foot-col" delay={0.08}>
          <p className="label">Sitemap</p>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`${base}#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="foot-col" delay={0.16}>
          <p className="label">Connect</p>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a href={s.link} target="_blank" rel="noopener noreferrer">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="foot-col" delay={0.24}>
          <p className="label">Contact</p>
          <ul>
            <li>
              <a href={email.href}>{email.val}</a>
            </li>
            <li>
              <a href={phone.href}>{phone.val}</a>
            </li>
            <li className="foot-meta">{location.val}</li>
            <li className="foot-meta">
              Local time <LocalTime />
            </li>
          </ul>
        </Reveal>
      </div>

      <div className="foot-mark" aria-hidden="true">
        <p className="big">
          <span ref={bigRef}>
            Shamroza<span className="big-dot" />
          </span>
        </p>
      </div>

      <div className="foot-strip">
        <div className="wrap foot-bar">
          <span className="label">© {new Date().getFullYear()} Shamroza Falak. All rights reserved.</span>
          <a href="#top" className="top-link label">
            Back to top
            <span className="top-btn">
              <ArrowUp size={15} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
