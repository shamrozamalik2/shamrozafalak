import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { PROJECTS, SOCIALS } from "../data/content";

const GITHUB = SOCIALS.find((s) => s.key === "github")?.link;
const pad = (n) => String(n).padStart(2, "0");

// Each card further down the stack sits a little across, up, smaller and turned. Offsets are a
// percentage of the card, so the stack keeps its shape and still fits on a narrow phone.
const stackTransform = (i) => `translate(${i * 3}%, ${-i * 2.8}%) scale(${1 - i * 0.045}) rotate(${-i * 2.2}deg)`;

// The work as a physical stack: drag the top card past ~10% of the deck width and it's thrown
// off with a lift and a roll, then re-stacks underneath. Arrow keys do the same when focused.
// Card positions are written imperatively (refs, not state) so drags never wait on a re-render.
function ProjectDeck({ projects }) {
  const deckRef = useRef(null);
  const cardRefs = useRef([]);
  const order = useRef(projects.map((_, i) => i));
  const busy = useRef(false);
  const drag = useRef(null);
  const reduced = useReducedMotion();
  const [top, setTop] = useState(0);
  const [status, setStatus] = useState("");

  const restack = () => {
    order.current.forEach((ci, i) => {
      const card = cardRefs.current[ci];
      card.style.transition = "";
      card.style.zIndex = String(40 - i);
      card.style.transform = stackTransform(i);
      card.style.opacity = i < 4 ? "1" : "0";
      card.inert = i !== 0;
    });
  };

  const settle = () => {
    restack();
    const t = order.current[0];
    setTop(t);
    setStatus(`${projects[t].title}. Card ${t + 1} of ${projects.length}.`);
  };

  useLayoutEffect(restack, []);

  const duration = reduced ? 0 : 400;

  const throwTop = (dir, dy = 0) => {
    if (busy.current) return;
    busy.current = true;
    const w = deckRef.current.clientWidth;
    const card = cardRefs.current[order.current[0]];
    card.style.transition = reduced ? "none" : "transform .4s cubic-bezier(.2,.7,.25,1), opacity .4s";
    card.style.transform = `translate(${dir * w * 1.05}px, ${dy - w * 0.08}px) scale(1.03) rotate(${dir * 24}deg)`;
    setTimeout(() => {
      order.current.push(order.current.shift());
      settle();
      busy.current = false;
    }, duration);
  };

  const previous = () => {
    if (busy.current) return;
    busy.current = true;
    order.current.unshift(order.current.pop());
    const w = deckRef.current.clientWidth;
    const card = cardRefs.current[order.current[0]];
    card.style.transition = "none";
    card.style.zIndex = "60";
    card.style.opacity = "1";
    card.style.transform = `translate(${-w * 1.05}px, ${-w * 0.08}px) scale(1.03) rotate(-24deg)`;
    void card.offsetWidth; // commit the off-deck position before animating back in
    settle();
    setTimeout(() => {
      busy.current = false;
    }, duration);
  };

  const onPointerDown = (e) => {
    if (busy.current || drag.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    if (e.target.closest("a")) return; // let the card's link be clicked
    const card = cardRefs.current[order.current[0]];
    if (!card.contains(e.target)) return;
    card.setPointerCapture(e.pointerId);
    card.style.transition = "none";
    drag.current = { id: e.pointerId, card, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    d.dx = e.clientX - d.x;
    d.dy = e.clientY - d.y;
    d.card.style.transform = `translate(${d.dx}px, ${d.dy}px) rotate(${d.dx * 0.06}deg) scale(1.03)`;
  };

  const onRelease = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    if (e.type === "pointerup" && Math.abs(d.dx) > deckRef.current.clientWidth * 0.1) {
      throwTop(d.dx > 0 ? 1 : -1, d.dy);
    } else {
      d.card.style.transition = "";
      d.card.style.transform = stackTransform(0);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      throwTop(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      previous();
    }
  };

  return (
    <>
      <div
        ref={deckRef}
        className="deck"
        tabIndex={0}
        role="group"
        aria-roledescription="card deck"
        aria-label={`Projects, ${projects.length} cards. Use the left and right arrow keys to flip through them.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onRelease}
        onPointerCancel={onRelease}
        onKeyDown={onKeyDown}
      >
        {projects.map((p, i) => {
          const Icon = p.icon;
          return (
            <article key={p.title} ref={(el) => (cardRefs.current[i] = el)} className="card">
              {/* Screenshot when there is one; until then a blueprint panel, so the card still looks finished. */}
              <div className="card-media">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    draggable="false"
                    loading="lazy"
                    className={p.imageFit === "contain" ? "is-contain" : undefined}
                    style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                  />
                ) : (
                  <>
                    <span className="card-num" aria-hidden="true">
                      {pad(i + 1)}
                    </span>
                    <Icon className="card-icon" size={22} aria-hidden="true" />
                  </>
                )}
                <span className="card-code">
                  {pad(i + 1)} / {pad(projects.length)}
                </span>
              </div>
              <div className="card-body">
                <p className="card-type">
                  {p.type}
                  {p.year && ` · ${p.year}`}
                </p>
                <h3 className="card-title">{p.title}</h3>
                <p className="card-desc">{p.desc}</p>
                <p className="card-stack">{p.stack.join(" · ")}</p>
                {p.link ? (
                  <a
                    className="card-link"
                    href={p.link.href}
                    {...(p.link.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {p.link.label} ↗
                  </a>
                ) : (
                  <span className="card-private">Walkthrough on request</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="label text-center">Drag or throw the top card · ← → when focused</p>
      <div className="dots" aria-hidden="true">
        {projects.map((p, i) => (
          <span key={p.title} className={i === top ? "on" : undefined} />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-h">
      <div className="wrap rel-grid">
        <Reveal className="rel-copy">
          <p className="eyebrow">Selected work</p>
          <h2 id="projects-h" data-split className="h2">
            Things I've built, from marketplace apps to Chrome extensions.
          </h2>
          <p className="lede">
            Work across backend engineering, GoHighLevel integrations and full-stack delivery. Throw the top card
            aside to see the next one.
          </p>
          <div className="btns">
            <a className="btn btn-solid" href="#contact">
              Start a project
            </a>
            <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">
              Code on GitHub
            </a>
          </div>
        </Reveal>
        <Reveal className="deck-col">
          <ProjectDeck projects={PROJECTS} />
        </Reveal>
      </div>
    </section>
  );
}
