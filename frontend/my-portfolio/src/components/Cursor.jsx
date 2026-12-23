import { useEffect, useRef, useState } from "react";
import { gsap, hasFinePointer, prefersReducedMotion } from "../lib/motion";

// A hairline ring that trails the pointer: it grows over links and buttons, and over the project
// deck it opens up and says "Drag". The native cursor stays visible; this only adds to it.
export default function Cursor() {
  const ringRef = useRef(null);
  const [enabled] = useState(() => hasFinePointer() && !prefersReducedMotion());

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    gsap.set(ring, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
    let visible = false;

    const move = (e) => {
      if (!visible) {
        gsap.set(ring, { x: e.clientX, y: e.clientY });
        gsap.to(ring, { autoAlpha: 1, duration: 0.3 });
        visible = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target.closest?.("a, button, .deck");
      const mode = !target ? "" : target.classList.contains("deck") ? "drag" : "link";
      if (ring.dataset.mode !== mode) ring.dataset.mode = mode;
    };
    const leave = () => {
      gsap.to(ring, { autoAlpha: 0, duration: 0.3 });
      visible = false;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ringRef} className="cursor" aria-hidden="true">
      <span>Drag</span>
    </div>
  );
}
