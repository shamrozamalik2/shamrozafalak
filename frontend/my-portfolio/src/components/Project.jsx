import { useEffect, useRef } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import Reveal from "./Reveal";
import { MAIN_PROJECT, SMALL_PROJECTS, pageHref } from "../data/site";

function Shots({ p, eager = false }) {
  return p.shots.map((s) => (
    <img key={s.slot} className={`shot shot-${s.slot}`} src={s.src} alt={s.alt} width={s.w} height={s.h} loading={eager ? "eager" : "lazy"} decoding="async" />
  ));
}

function MainCard({ p, Heading, eager }) {
  return (
    <Reveal as="article" id={p.id} className="pmain tone-dark">
      <div className="pmain-copy">
        <p className="label">{p.kind}</p>
        <Heading className="pmain-title">{p.title}</Heading>
        <p className="pmain-text">{p.short}</p>
        <p className="label">{p.stack.join(", ")}</p>
        <a className="pill-go" href={p.link.href}>
          {p.link.label}
          <span className="go" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
      <div className="pmain-visual">
        <Shots p={p} eager={eager} />
      </div>
    </Reveal>
  );
}

// Opens by itself when the page is reached through a link to this project (/projects/#id).
function CardDetails({ p }) {
  const ref = useRef(null);
  useEffect(() => {
    const openIfLinked = () => {
      if (window.location.hash === `#${p.id}`) ref.current.open = true;
    };
    openIfLinked();
    window.addEventListener("hashchange", openIfLinked);
    return () => window.removeEventListener("hashchange", openIfLinked);
  }, [p.id]);

  return (
    <details ref={ref} className="pcard-details">
      <summary>
        Details<span className="sr-only"> about {p.title}</span>
        <Plus size={18} aria-hidden="true" />
      </summary>
      <div className="pcard-more">
        <p>{p.overview}</p>
        <h3>What I built</h3>
        <ul className="dash-list">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {p.challenges && (
          <>
            <h3>What made it hard</h3>
            <ul className="dash-list">
              {p.challenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </>
        )}
        {p.note && <p>{p.note}</p>}
      </div>
    </details>
  );
}

function SmallCard({ p, Heading, detailed, delay }) {
  const body = (
    <>
      <div className={`pcard-visual pcard-visual--${p.id}`}>
        <Shots p={p} />
      </div>
      <div className="pcard-copy">
        <Heading className="pcard-title">{p.title}</Heading>
        <p>{p.short}</p>
        {detailed && <p className="label">{p.stack.join(", ")}</p>}
      </div>
    </>
  );
  return (
    <Reveal as="article" id={detailed ? p.id : undefined} className="pcard" delay={delay}>
      {detailed ? (
        <>
          {body}
          <CardDetails p={p} />
        </>
      ) : (
        <a href={`${pageHref("projects")}#${p.id}`}>{body}</a>
      )}
    </Reveal>
  );
}

// ProBusinessCloud as the one large card, every other project as a small one. Home links each small
// card to its place on the Projects page; there (`detailed`) the cards open to show the rest.
export default function ProjectCards({ detailed = false }) {
  const Heading = detailed ? "h2" : "h3";
  return (
    <div className="pcards">
      <MainCard p={MAIN_PROJECT} Heading={Heading} eager={detailed} />
      {SMALL_PROJECTS.map((p, i) => (
        <SmallCard key={p.id} p={p} Heading={Heading} detailed={detailed} delay={(i % 3) * 0.06} />
      ))}
    </div>
  );
}
