import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import { CONTACT_INFO, SOCIALS } from "../data/content";

const email = CONTACT_INFO.find((c) => c.label === "Email");
const linkedin = SOCIALS.find((s) => s.key === "linkedin");

// Scales the closing wordmark to the full page width; CSS then nudges it down so the page edge crops it.
function useFitWidth(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const w = el.getBoundingClientRect().width;
      if (w) el.style.fontSize = `${(100 * document.documentElement.clientWidth * 0.96) / w}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [ref]);
}

export default function Footer() {
  const bigRef = useRef(null);
  useFitWidth(bigRef);

  return (
    <footer className="border-t border-hair pt-[clamp(88px,11vw,150px)] overflow-hidden">
      <div className="wrap close-top">
        <Reveal className="grid gap-4 min-w-0">
          <p className="eyebrow">Available for work</p>
          <h2 data-split className="h2">Have a project in mind? Let's build it.</h2>
          <p className="fine">
            {email.val} · Usually replies within 24 hours
          </p>
        </Reveal>
        <Reveal className="btns">
          <a className="btn btn-solid" href="#contact">
            Send a message
          </a>
          <a className="btn" href={linkedin.link} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </Reveal>
      </div>

      <div className="border-t border-hair">
        <div className="wrap foot label">
          <span>© {new Date().getFullYear()} Shamroza Falak · MERN Stack &amp; GHL Developer</span>
          <span className="flex gap-5">
            {SOCIALS.map((s) => (
              <a key={s.key} href={s.link} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>

      <p className="big" aria-hidden="true">
        <span ref={bigRef}>
          Shamroza<i>.</i>
        </span>
      </p>
    </footer>
  );
}
