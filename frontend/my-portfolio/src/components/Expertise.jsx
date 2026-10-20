import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/motion";
import { EXPERTISE_CARDS, TAGS } from "../data/content";

const pad = (n) => String(n).padStart(2, "0");

// Full-bleed band of tools, alternating solid and outlined. It loops continuously, speeds up with
// scroll velocity and follows the scroll direction. With reduced motion it simply sits still.
function ToolsBand() {
  const trackRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const loop = gsap.to(trackRef.current, { xPercent: -50, duration: 50, ease: "none", repeat: -1 });
      // Start deep into the infinite repeat so a negative timeScale (scrolling up) can run backwards
      // instead of stopping at time zero.
      loop.totalTime(loop.duration() * 100);
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const dir = self.direction;
          const boost = Math.min(Math.abs(self.getVelocity()) / 250, 5);
          gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.2, overwrite: true });
          gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2, ease: "power2.out" });
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const words = [...TAGS, ...TAGS]; // two copies so -50% lands exactly on the start of the second
  return (
    <div className="tools-band" aria-hidden="true">
      <div ref={trackRef} className="tools-track">
        {words.map((t, i) => (
          <span key={i} className="tools-item">
            <span className={i % 2 ? "tool-word o" : "tool-word"}>{t}</span>
            <span className="tool-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}

// An index of disciplines. Hovering, focusing or scrolling past a row makes it active, and the
// sticky panel beside the list shows that discipline in detail. On phones every row shows its
// detail inline instead.
export default function Expertise() {
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const item = EXPERTISE_CARDS[active];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      gsap.utils.toArray(".ex-row", listRef.current).forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 58%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="expertise" className="section" aria-labelledby="expertise-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">Expertise</p>
          <h2 id="expertise-h" data-split className="h2">
            What I bring to every project, from schema to shipped UI.
          </h2>
        </Reveal>

        <div className="ex-grid">
          <ol ref={listRef} className="ex-list">
            {EXPERTISE_CARDS.map((c, i) => (
              <li key={c.title} className={i === active ? "ex-row is-active" : "ex-row"}>
                <button
                  type="button"
                  className="ex-btn"
                  aria-controls="ex-detail"
                  aria-current={i === active ? "true" : undefined}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="ex-idx">{pad(i + 1)}</span>
                  <span className="ex-name">{c.title}</span>
                </button>
                <div className="ex-inline">
                  <p>{c.desc}</p>
                  <p className="ex-tools-line">{c.tools.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside id="ex-detail" className="ex-detail" aria-live="polite">
            {/* Keyed by discipline, so the CSS fade-in replays on every change. */}
            <div key={item.title} className="ex-detail-in">
              <span className="ex-num" aria-hidden="true">
                {pad(active + 1)}
              </span>
              <p className="label">
                {pad(active + 1)} / {pad(EXPERTISE_CARDS.length)}
              </p>
              <h3 className="ex-dname">{item.title}</h3>
              <p className="ex-desc">{item.desc}</p>
              <div className="ex-tools">
                <span className="label">Tools</span>
                <ul>
                  {item.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <ToolsBand />
      <p className="sr-only">Tools: {TAGS.join(", ")}</p>
    </section>
  );
}
