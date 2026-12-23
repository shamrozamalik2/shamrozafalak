import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// A project's picture: real screenshots set large on the project's own colour, running off the edge
// of the tile. The front layer drifts against the page as you scroll. Positions per slot are in
// index.css under "Project scenes".
export default function ProjectScene({ p, eager = false, className = "" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const front = useTransform(smooth, [0, 1], ["7%", "-7%"]);
  const back = useTransform(smooth, [0, 1], ["2%", "-2%"]);

  return (
    <div ref={ref} className={`scene scene--${p.id} ${className}`}>
      {p.scene.map((s) => (
        <motion.div key={s.slot} className={`scene-layer scene-${s.slot}`} style={reduced ? undefined : { y: s.front ? front : back }}>
          <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading={eager ? "eager" : "lazy"} decoding="async" />
        </motion.div>
      ))}
    </div>
  );
}
