import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { PBC, PBC_SHOWCASE } from "../data/probusiness";

const SCREENS = PBC_SHOWCASE.filter((s) => s.phone);

// The scene pins and follows the scroll only where it fits the screen and motion is welcome;
// otherwise it is an ordinary card and the tabs switch it.
const PIN_QUERY = "(min-height: 620px) and (prefers-reduced-motion: no-preference)";
const subscribe = (onChange) => {
  const mq = window.matchMedia(PIN_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const canPin = () => window.matchMedia(PIN_QUERY).matches;

// ProBusinessCloud, the main project: one stage that stays put while its screens change with the
// scroll and the sun rises behind them.
export default function PbcShowcase() {
  const ref = useRef(null);
  const pinned = useSyncExternalStore(subscribe, canPin, () => false);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sunY = useTransform(scrollYProgress, [0, 1], ["38%", "-14%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pinned) setActive(Math.min(SCREENS.length - 1, Math.floor(v * SCREENS.length)));
  });

  const show = (i) => {
    if (!pinned) return setActive(i);
    const box = ref.current.getBoundingClientRect();
    const travel = box.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + box.top + (travel * (i + 0.5)) / SCREENS.length, behavior: "smooth" });
  };

  return (
    <div ref={ref} className={`show${pinned ? " is-pinned" : ""}`} style={{ "--screens": SCREENS.length }}>
      <article className="show-stage tone-dark" aria-labelledby="show-h">
        <motion.div className="show-sun" style={pinned ? { y: sunY } : undefined} aria-hidden="true" />

        <div className="show-copy">
          <h3 id="show-h" className="show-name">
            {PBC.name}
          </h3>
          <div className="show-texts">
            {SCREENS.map((s, i) => (
              <div key={s.id} className={`show-text${i === active ? " is-on" : ""}`} aria-hidden={i !== active}>
                <p className="show-title">{s.title}</p>
                <p className="show-desc">{s.text}</p>
                <ul>
                  {s.points.slice(0, 3).map((pt) => (
                    <li key={pt}>
                      <Check size={16} aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a className="pill-go" href={PBC.path}>
            Read the case study
            <span className="go" aria-hidden="true">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>

        <div className="show-visual">
          <div className="show-web">
            {SCREENS.map((s, i) => (
              <img key={s.id} className={i === active ? "is-on" : ""} src={s.image} alt={i === active ? `ProBusinessCloud, ${s.title.toLowerCase()}` : ""} width="1600" height="1000" loading="lazy" decoding="async" />
            ))}
          </div>
          <div className="show-phone">
            {SCREENS.map((s, i) => (
              <img key={s.id} className={i === active ? "is-on" : ""} src={s.phone} alt={i === active ? `${s.title} on a phone` : ""} width="600" height="1298" loading="lazy" decoding="async" />
            ))}
          </div>
        </div>

        <div className="show-tabs" role="group" aria-label="ProBusinessCloud screens">
          {SCREENS.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === active} onClick={() => show(i)}>
              {s.tab}
            </button>
          ))}
        </div>
      </article>
    </div>
  );
}
