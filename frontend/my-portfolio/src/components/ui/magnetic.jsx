// Adapted from Animate UI — Magnetic effect (https://animate-ui.com, MIT).
// Converted to JavaScript; `asChild` dropped (the wrapper is an inline-block motion.div). Off on touch
// screens and with reduced motion.
import { useCallback, useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function Magnetic({
  strength = 0.35,
  range = 120,
  springOptions = { stiffness: 120, damping: 12, mass: 0.5 },
  style,
  children,
  ...props
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const isTouch = useMemo(() => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches, []);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springOptions);
  const y = useSpring(rawY, springOptions);

  const compute = useCallback(
    (e) => {
      if (!ref.current) return;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const dx = e.clientX - (left + width / 2);
      const dy = e.clientY - (top + height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist <= range) {
        const factor = (1 - dist / range) * strength;
        rawX.set(dx * factor);
        rawY.set(dy * factor);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    },
    [range, strength, rawX, rawY]
  );

  useEffect(() => {
    if (isTouch || reduced) return;
    window.addEventListener("mousemove", compute);
    return () => window.removeEventListener("mousemove", compute);
  }, [compute, isTouch, reduced]);

  return (
    <motion.div ref={ref} style={{ display: "inline-block", ...style, x, y }} {...props}>
      {children}
    </motion.div>
  );
}
