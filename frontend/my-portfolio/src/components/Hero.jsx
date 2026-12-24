import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import portrait from "../assets/portrait-cutout.webp";
// assets/pbc/mobile-pos.webp set in an iPhone frame, with a status bar and Dynamic Island.
import iphonePos from "../assets/pbc/iphone-pos.webp";
import Reveal from "./Reveal";
import { Magnetic } from "./ui/magnetic";
import StaggerText from "./ui/stagger-text";
import { INTRO } from "../data/site";
import { PBC } from "../data/probusiness";

const EASE = [0.22, 1, 0.36, 1];
// Actions from the execution log of the GoHighLevel Stripe app (assets/work/ghl-logs-table.webp).
const LOG = ["Create Subscription", "Retrieve Customer By Email", "Add to workflow"];

// The build renders this page without a window, before any scrolling.
const isWide = () => typeof window !== "undefined" && window.innerWidth > 900;

// A piece of real work floating beside the portrait. `depth` sets how far it follows the pointer and
// how fast it leaves as you scroll. On phones and tablets the pieces keep close to the photo, clear of
// the text below it, and drift on their own (CSS), as there is no pointer to follow. Decorative.
function Float({ className, depth, px, py, scroll, delay, children }) {
  const x = useTransform(px, (v) => v * depth);
  const y = useTransform([py, scroll], ([p, s]) => p * depth - s * depth * (isWide() ? 9 : 1.5));
  return (
    <motion.div className={`hero-float ${className}`} style={{ x, y }}>
      <motion.div className="hf-in" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: EASE, delay }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 18 });
  const py = useSpring(rawY, { stiffness: 60, damping: 18 });

  const follow = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    rawX.set(e.clientX / window.innerWidth - 0.5);
    rawY.set(e.clientY / window.innerHeight - 0.5);
  };
  const float = { px, py, scroll: scrollYProgress };

  return (
    <section id="top" ref={ref} aria-labelledby="hero-h" onPointerMove={follow}>
      <div className="hero-card tone-dark">
        <div className="wrap hero-inner">
          <div className="hero-visual" aria-hidden="true">
            <motion.div className="hero-sun" style={reduced ? { x: "-50%", y: "-50%" } : { x: "-50%", y: "-50%", scale: sunScale }} />
            <motion.img
              className="hero-photo"
              style={reduced ? { x: "-50%" } : { x: "-50%", y: photoY }}
              src={portrait}
              alt="Shamroza Falak, full-stack MERN developer"
              width="543"
              height="542"
              fetchPriority="high"
            />
          </div>

          <div className="hero-floats" aria-hidden="true">
            <Float className="hf-log" depth={22} delay={0.35} {...float}>
              <div className="hf-panel">
                <p>GoHighLevel app</p>
                <ul>
                  {LOG.map((l) => (
                    <li key={l}>
                      {l}
                      <Check size={14} />
                    </li>
                  ))}
                </ul>
              </div>
            </Float>
            <Float className="hf-web" depth={-30} delay={0.5} {...float}>
              <img src={PBC.images.dashboard} alt="" width="1600" height="1000" />
            </Float>
            <Float className="hf-phone" depth={46} delay={0.65} {...float}>
              <img src={iphonePos} alt="" width="400" height="829" />
            </Float>
          </div>

          <div className="hero-left">
            <h1 id="hero-h">
              <span className="hero-hey">Hey, I'm Shamroza Falak</span>
              <span className="hero-role">
                <StaggerText>Full-stack</StaggerText>
                <br />
                <StaggerText delay={0.12}>developer</StaggerText>
              </span>
            </h1>
          </div>

          <div className="hero-right">
            <Reveal as="p" className="hero-intro">
              {INTRO.text}
            </Reveal>
            <Magnetic style={{ display: "block" }} strength={0.15}>
              <a className="pill-go" href="#home-contact">
                Start a project with me
                <span className="go" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </Magnetic>
          </div>

          <ul className="hero-disc" aria-label="Disciplines">
            {INTRO.disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
