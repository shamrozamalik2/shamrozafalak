import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, SplitText, PRELOADER_DONE, hasFinePointer, prefersReducedMotion } from "../lib/motion";

// Page-wide motion that isn't owned by any one section. Renders nothing; with reduced motion it
// does nothing either, so that render is simply the finished page.
export default function MotionLayer() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = document.documentElement;

    // Smooth scroll. Lenis moves the real window scroll position, so Framer's useScroll (the portal)
    // and ScrollTrigger both keep reading true positions. GSAP's ticker drives it so they stay in step.
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -58 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pinned sections measure heights, so re-measure once fonts and the preloader have settled.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);

    const startLenis = () => {
      lenis.start();
      refresh();
    };
    if (root.classList.contains("is-loading")) {
      lenis.stop();
      window.addEventListener(PRELOADER_DONE, startLenis, { once: true });
    }

    const cleanups = [];
    const ctx = gsap.context(() => {
      // Headings rise word by word out of a per-line mask. Once only: a re-split (fonts loading,
      // resize) after the reveal has played must not hide the words again.
      const revealed = new WeakSet();
      gsap.utils.toArray("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            if (revealed.has(el)) return;
            return gsap.from(self.words, {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.045,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
              onComplete: () => revealed.add(el),
            });
          },
        });
      });

      // Hairline dividers (class "draw") draw in from the left.
      gsap.utils.toArray(".draw").forEach((row) => {
        gsap.fromTo(
          row,
          { "--rule": 0 },
          { "--rule": 1, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: row, start: "top 92%", once: true } }
        );
      });

      // Magnetic buttons: they lean toward the pointer and spring back on leave.
      if (hasFinePointer()) {
        gsap.utils.toArray(".btn-solid, [data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
          const move = (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * 0.3);
            yTo((e.clientY - r.top - r.height / 2) * 0.4);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      window.removeEventListener(PRELOADER_DONE, startLenis);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
