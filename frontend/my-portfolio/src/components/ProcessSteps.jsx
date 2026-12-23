import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import Reveal from "./Reveal";
import { PROCESS } from "../data/site";

// The heading holds still while the steps pass, and a line fills down to the step you have reached.
export default function ProcessSteps({
  title = "How a project moves",
  lede = "Four steps, in order. Each one ends with something you can see before the next begins.",
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });

  return (
    <section className="section" aria-labelledby="process-h">
      <div className="wrap flow">
        <div className="flow-head">
          <h2 id="process-h" className="h2">
            {title}
          </h2>
          <p className="lede">{lede}</p>
        </div>
        <div className="flow-body" ref={ref}>
          <div className="flow-line" aria-hidden="true">
            <motion.div style={reduced ? undefined : { scaleY: scrollYProgress }} />
          </div>
          <ol>
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.title} className="flow-step">
                <span className="flow-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
