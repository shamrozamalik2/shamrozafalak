import { useLayoutEffect, useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import portrait from "../assets/portrait.webp";
import { CONTACT_INFO } from "../data/content";

const location = CONTACT_INFO.find((c) => c.label === "Location")?.val;

// The portal: two panels part to uncover the photo while the name grows, tightens its tracking
// and splits to opposite edges. Every value hangs off two CSS variables written from scroll
// POSITION (--p over the whole hero, --o reaching 1 a little earlier), so it all plays in reverse
// when scrolling back up. With reduced motion the hero renders static and already open.
export default function Hero() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end end"] });

  const apply = (p) => {
    const stage = stageRef.current;
    if (!stage || reduced) return;
    stage.style.setProperty("--p", p.toFixed(4));
    stage.style.setProperty("--o", Math.min(1, p / 0.72).toFixed(4));
  };

  useMotionValueEvent(scrollYProgress, "change", apply);
  // A reload part-way down the page doesn't emit a change event, so sync once on mount.
  useLayoutEffect(() => apply(scrollYProgress.get()));

  return (
    <section ref={heroRef} id="top" className="hero" data-static={reduced ? "" : undefined} aria-label="Introduction">
      <div ref={stageRef} className="stage">
        <img
          className="h-img"
          src={portrait}
          alt="Shamroza Falak seated in front of the LevelUp Marketplace and HighLevel signs"
          fetchPriority="high"
        />
        <div className="h-duo" aria-hidden="true" />
        <div className="h-veil" aria-hidden="true" />
        <div className="panel panel-l" aria-hidden="true" />
        <div className="panel panel-r" aria-hidden="true" />
        <span className="dot dot-a" aria-hidden="true" />
        <span className="dot dot-b" aria-hidden="true" />

        <h1 className="title">
          <span className="t-a">Shamroza</span>
          <span className="t-b">Falak</span>
        </h1>

        <p className="meta meta-t meta-l label">
          <b>MERN + GoHighLevel</b> Developer
        </p>
        <p className="meta meta-t meta-r label meta-hide-sm">{location}</p>
        <p className="meta meta-b meta-l label">
          <span className="rule" /> Scroll
        </p>
        <p className="meta meta-b meta-r label">
          Replies <b>within 24h</b>
        </p>
      </div>
    </section>
  );
}
