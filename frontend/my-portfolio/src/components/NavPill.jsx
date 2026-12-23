import { motion, useScroll } from "framer-motion";
import { NAV_LINKS } from "../data/content";

// `base` is "/" on other pages, so section links lead back to the home page.
export default function NavPill({ base = "" }) {
  const { scrollYProgress } = useScroll();

  return (
    <nav className="bar" aria-label="Main">
      <div className="bar-in">
        <a href={base || "#top"} className="mark">
          Shamroza<i>.</i>
        </a>

        <ul className="links">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a href={`${base}#${l.id}`}>{l.label}</a>
            </li>
          ))}
        </ul>

        <a href={`${base}#contact`} className="btn" data-magnetic>
          Hire me
        </a>
      </div>
      <motion.span className="bar-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </nav>
  );
}
