import { useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import workspace from "../assets/workspace.webp";
import Reveal from "./Reveal";

export default function About() {
  const foldRef = useRef(null);
  const orbRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: foldRef, offset: ["start end", "end start"] });

  // The circular image drifts with scroll position, so it reverses on the way back up. It doesn't
  // rotate: the photo has a screen logo and hands in it, which look wrong turned sideways.
  useMotionValueEvent(scrollYProgress, "change", (d) => {
    if (!reduced && orbRef.current) orbRef.current.style.setProperty("--d", d.toFixed(4));
  });

  return (
    <section ref={foldRef} id="about" className="fold" aria-labelledby="about-label">
      <div className="wrap fold-grid">
      <div className="fold-in">
        <Reveal as="p" className="eyebrow" id="about-label">
          About
        </Reveal>
        <Reveal as="p" className="statement" data-split>
          I build <em>the systems businesses rely on</em> to scale.
        </Reveal>
        <Reveal as="p" className="lede">
          My approach is simple: understand the real bottleneck, design something reliable around it, and
          ship it properly. That might be a MERN stack API, a GoHighLevel automation, or a webhook pipeline
          handling real production traffic.
        </Reveal>
        <Reveal className="index">
          <span className="num" aria-hidden="true">
            4+
          </span>
          <span className="label">
            Years hands-on with MERN and GoHighLevel. Started as a Software Engineering student at NUML.
          </span>
        </Reveal>
      </div>
      <Reveal className="orb-wrap">
        <img
          ref={orbRef}
          className="orb"
          src={workspace}
          alt="Shamroza typing at her desk, with code on one screen and the LevelUp Marketplace logo on another"
          loading="lazy"
        />
      </Reveal>
      </div>
    </section>
  );
}
