import { useEffect, useRef } from "react";
import { CONTACT_INFO, SOCIALS } from "../data/content";
import { PAGES } from "../data/site";
import LineHoverLink from "./ui/line-hover-link";

const contact = (label) => CONTACT_INFO.find((c) => c.label === label);

// Scales the closing wordmark so it spans the footer width exactly.
function useFitWidth(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const box = el.parentElement.getBoundingClientRect().width;
      el.style.fontSize = "100px";
      const w = el.getBoundingClientRect().width;
      // 0.9 leaves room for the italic overhang on the last letter.
      if (w && box) el.style.fontSize = `${(100 * box * 0.9) / w}px`;
    };
    fit();
    // The font stylesheet loads late, so fonts.ready can resolve before the serif arrives: refit
    // whenever a font finishes loading, and on resize.
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener("loadingdone", fit);
    window.addEventListener("resize", fit);
    return () => {
      document.fonts?.removeEventListener("loadingdone", fit);
      window.removeEventListener("resize", fit);
    };
  }, [ref]);
}

// Charlotte footer, the same on every page: a statement, Contact / Menu / Follow columns, and the
// name set full-width in the italic serif at the foot.
export default function Footer() {
  const markRef = useRef(null);
  useFitWidth(markRef);

  return (
    <footer className="foot2 tone-dark">
      <div className="wrap">
        <div className="foot2-top">
          <div className="foot2-lead">
            <p className="label">What's your business waiting for?</p>
            <p className="foot2-statement">Let's build software that runs your business, not the other way round.</p>
          </div>
          <div className="foot2-cols">
            <div>
              <p className="label">Contact</p>
              <ul>
                <li>
                  <a href={contact("Phone").href}>{contact("Phone").val}</a>
                </li>
                <li>
                  <a href={contact("Email").href}>{contact("Email").val}</a>
                </li>
              </ul>
            </div>
            <div>
              <p className="label">Menu</p>
              <ul>
                {PAGES.map((p) => (
                  <li key={p.id}>
                    <LineHoverLink href={p.href}>{p.label}</LineHoverLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label">Follow</p>
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.key}>
                    <LineHoverLink href={s.link} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </LineHoverLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="foot2-mark" aria-hidden="true">
          <span ref={markRef}>Shamroza</span>
        </p>

        <div className="foot2-bar label">
          <span>© {new Date().getFullYear()} Shamroza Falak. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
