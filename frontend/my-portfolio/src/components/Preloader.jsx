import { useEffect, useRef, useState } from "react";
import { gsap, PRELOADER_DONE, prefersReducedMotion } from "../lib/motion";

const MIN_MS = 1000; // long enough to read as intentional
const MAX_MS = 4000; // never hold a slow connection hostage

// A short counted intro. It waits for what the first frame actually needs (the hero photo and the
// fonts), then the curtain lifts onto the closed portal, which is the same colour, so it reads as
// one continuous move. Skipped entirely with reduced motion.
export default function Preloader() {
  const rootRef = useRef(null);
  const countRef = useRef(null);
  const ruleRef = useRef(null);
  const [show, setShow] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!show) return;
    const html = document.documentElement;
    html.classList.add("is-loading");
    let cancelled = false;

    const counter = { v: 0 };
    // Guarded: ctx.revert() on unmount rewinds these tweens, which fires onUpdate after the nodes are
    // gone. Throwing there (inside React's effect cleanup) would unmount the whole app.
    const render = () => {
      if (!countRef.current || !ruleRef.current) return;
      countRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
      ruleRef.current.style.transform = `scaleX(${counter.v / 100})`;
    };

    const ctx = gsap.context(() => {
      const crawl = gsap.to(counter, { v: 86, duration: 1.2, ease: "power2.out", onUpdate: render });

      const img = document.querySelector(".h-img");
      const assets = Promise.all([document.fonts?.ready, img?.decode?.().catch(() => {})]);
      const minWait = new Promise((r) => setTimeout(r, MIN_MS));
      const maxWait = new Promise((r) => setTimeout(r, MAX_MS));

      Promise.race([Promise.all([assets, minWait]), maxWait]).then(() => {
        if (cancelled) return;
        ctx.add(() => {
          crawl.kill();
          gsap
            .timeline({
              onComplete: () => {
                html.classList.remove("is-loading");
                window.dispatchEvent(new Event(PRELOADER_DONE));
                setShow(false);
              },
            })
            .to(counter, { v: 100, duration: 0.45, ease: "power2.out", onUpdate: render })
            .to(rootRef.current, { yPercent: -100, duration: 1.05, ease: "expo.inOut" }, "+=0.12");
        });
      });
    });

    return () => {
      cancelled = true;
      ctx.revert();
      html.classList.remove("is-loading");
    };
  }, [show]);

  if (!show) return null;
  return (
    <div ref={rootRef} className="loader" aria-hidden="true">
      <div className="wrap loader-in">
        <span className="label">
          <b>Shamroza Falak</b> · Portfolio
        </span>
        <span ref={countRef} className="loader-count">
          000
        </span>
      </div>
      <span ref={ruleRef} className="loader-rule" />
    </div>
  );
}
