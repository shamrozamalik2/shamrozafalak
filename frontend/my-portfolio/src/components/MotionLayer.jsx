import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Smooth scrolling only, and only when the visitor hasn't asked for reduced motion. Lenis moves the
// real window scroll position, so anchors, Framer's in-view reveals and the browser all stay in step.
export default function MotionLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -64 } });
    return () => lenis.destroy();
  }, []);

  return null;
}
