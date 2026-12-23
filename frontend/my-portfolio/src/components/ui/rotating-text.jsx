// Adapted from Animate UI — Rotating Text (https://animate-ui.com, MIT).
// Converted to JavaScript; uses framer-motion (the same library as `motion/react`); respects reduced motion.
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

const RotatingTextContext = createContext(null);

export function RotatingTextContainer({ text, y = -50, duration = 2000, delay = 0, style, ...props }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const words = Array.isArray(text) ? text : [text];

  useEffect(() => {
    if (words.length < 2 || reduced || !isInView) return;
    let intervalId;
    const timeoutId = setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      intervalId = setInterval(() => setIndex((i) => (i + 1) % words.length), duration);
    }, delay);
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [words.length, duration, delay, reduced, isInView]);

  return (
    <RotatingTextContext.Provider value={{ currentText: words[index], y, reduced }}>
      <div ref={ref} style={{ overflow: "hidden", paddingBlock: "0.25rem", ...style }} {...props} />
    </RotatingTextContext.Provider>
  );
}

export function RotatingText({ transition = { duration: 0.35, ease: "easeOut" }, ...props }) {
  const ctx = useContext(RotatingTextContext);
  if (!ctx) throw new Error("RotatingText must be used inside RotatingTextContainer");
  const { currentText, y, reduced } = ctx;
  if (reduced) return <div {...props}>{currentText}</div>;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={currentText}
        transition={transition}
        initial={{ opacity: 0, y: -y }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y }}
        {...props}
      >
        {currentText}
      </motion.div>
    </AnimatePresence>
  );
}
