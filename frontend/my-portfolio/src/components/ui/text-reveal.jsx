// Adapted from Forge UI — Text Reveal (https://www.forgeui.in).
// Converted to JavaScript. Changed to start when scrolled into view (the original runs on mount, off
// screen), to run once, and to skip the effect entirely with reduced motion.
import { useEffect } from "react";
import { motion, stagger, useAnimate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/cn";

export default function TextReveal({ text, className, as: Tag = "p", filter = true, duration = 0.5, staggerDelay = 0.04 }) {
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const words = text.split(" ");

  useEffect(() => {
    if (!inView || reduced) return;
    animate("span", { opacity: 1, filter: filter ? "blur(0px)" : "none" }, { duration, delay: stagger(staggerDelay), ease: "easeOut" });
  }, [inView, reduced, animate, duration, filter, staggerDelay]);

  if (reduced) return <Tag className={className}>{text}</Tag>;

  return (
    <Tag ref={scope} className={cn(className)} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={word + i}
          aria-hidden="true"
          className="inline-block"
          style={{ filter: filter ? "blur(8px)" : "none", opacity: 0, marginRight: "0.25em" }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
