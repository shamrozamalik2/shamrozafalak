import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { EXPERIENCE_ROLES } from "../data/content";

const companies = [...new Set(EXPERIENCE_ROLES.map((r) => r.company))];
const periods = [...new Set(EXPERIENCE_ROLES.map((r) => r.period))];
const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
const count = NUMBER_WORDS[EXPERIENCE_ROLES.length] ?? EXPERIENCE_ROLES.length;
const pad = (n) => String(n).padStart(2, "0");

// On wide screens the section pins and the specialisms slide past horizontally, scrubbed by scroll
// position (so it reverses on the way back up). The CSS default is a vertical stack, which is what
// phones and reduced-motion visitors get; the "is-h" class switches the horizontal layout on.
export default function Experience() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    const panels = gsap.utils.toArray(".xp-panel", section);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px)", () => {
      section.classList.add("is-h");
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      let active = -1;
      const setActive = (i) => {
        if (i === active) return;
        active = i;
        panels.forEach((p, k) => p.classList.toggle("is-active", k === i));
        countRef.current.textContent = pad(i + 1);
      };
      setActive(0);

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            fillRef.current.style.transform = `scaleX(${self.progress})`;
            setActive(Math.round(self.progress * (panels.length - 1)));
          },
        },
      });

      return () => {
        section.classList.remove("is-h");
        panels.forEach((p) => p.classList.remove("is-active"));
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="section xp" aria-labelledby="experience-h">
      <div ref={pinRef} className="xp-pin">
        <Reveal className="wrap xp-head">
          <p className="eyebrow">Experience</p>
          <h2 id="experience-h" data-split className="h2">
            {count} specialisms, one team.
          </h2>
          <p className="label">
            {companies.join(", ")} · {periods.join(", ")}
          </p>
        </Reveal>

        <div ref={trackRef} className="xp-track">
          {EXPERIENCE_ROLES.map((r, i) => (
            <article key={r.role} className="xp-panel">
              <span className="xp-num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <p className="label">{r.role}</p>
              <h3 className="xp-name">{r.short}</h3>
              <p className="xp-sum">{r.summary}</p>
              <ul className="role-hl">
                {r.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="wrap xp-progress" aria-hidden="true">
          <span className="label">
            <b ref={countRef}>01</b> / {pad(EXPERIENCE_ROLES.length)}
          </span>
          <span className="xp-bar">
            <span ref={fillRef} />
          </span>
          <span className="label">Scroll</span>
        </div>
      </div>
    </section>
  );
}
