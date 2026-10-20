import { motion, useScroll } from "framer-motion";
import { NAV_LINKS } from "../data/content";

export default function NavPill() {
  const { scrollYProgress } = useScroll();

  return (
    <nav className="bar" aria-label="Main">
      <div className="bar-in">
        <a href="#top" className="mark">
          Shamroza<i>.</i>
        </a>

        <ul className="links">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.label}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn" data-magnetic>
          Hire me
        </a>
      </div>
      <motion.span className="bar-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </nav>
  );
}
