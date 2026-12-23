import Reveal from "./Reveal";
import { BrowserFrame, PhoneFrame } from "./DeviceFrames";
import { pageHref } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");

function Shots({ p }) {
  return p.images.map((img, k) =>
    img.phone ? (
      <Reveal key={k} className="proj-phone" delay={0.12}>
        <PhoneFrame src={img.src} alt={img.alt} />
      </Reveal>
    ) : (
      <Reveal key={k} className="proj-shot" delay={k * 0.1}>
        <BrowserFrame src={img.src} alt={img.alt} label={img.label} />
      </Reveal>
    )
  );
}

function Head({ p, i, as: H = "h2" }) {
  return (
    <div className="proj-head">
      <Reveal className="proj-title-wrap">
        <p className="eyebrow">
          <span className="n">{pad(i + 1)}</span> {p.kind}
        </p>
        <H id={`proj-${p.id}`} className="proj-title">
          {p.title}
        </H>
      </Reveal>
      {p.role && (
        <Reveal as="dl" className="proj-meta" delay={0.08}>
          <dt>Role</dt>
          <dd>{p.role}</dd>
          <dt>Stack</dt>
          <dd>{p.stack.join(", ")}</dd>
        </Reveal>
      )}
    </div>
  );
}

// Full presentation on the Projects page: screenshots, then overview, challenges and features.
export function ProjectStory({ p, i }) {
  if (p.status === "soon") {
    return (
      <article id={p.id} className="proj proj--soon" aria-labelledby={`proj-${p.id}`}>
        <Head p={p} i={i} />
        <p className="proj-soon-note label">{p.note}</p>
      </article>
    );
  }

  const overview = Array.isArray(p.overview) ? p.overview : [p.overview];
  return (
    <article id={p.id} className={`proj proj--${p.layout}`} aria-labelledby={`proj-${p.id}`}>
      <Head p={p} i={i} />
      {p.images?.length > 0 && (
        <div className="proj-body">
          <Shots p={p} />
        </div>
      )}
      {p.caption && <p className="label proj-cap">{p.caption}</p>}

      <div className="proj-notes">
        <Reveal as="div" className="proj-note">
          <h3 className="label">Overview</h3>
          {overview.map((t) => (
            <p key={t.slice(0, 24)} className="proj-overview">
              {t}
            </p>
          ))}
          {p.note && <p className="label">{p.note}</p>}
        </Reveal>
        {p.challenges?.length > 0 && (
          <Reveal as="div" className="proj-note" delay={0.06}>
            <h3 className="label">Challenges</h3>
            <ul className="dash-list">
              {p.challenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>
        )}
        <Reveal as="div" className="proj-note" delay={0.12}>
          <h3 className="label">What I built</h3>
          <ul className="dash-list">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {p.link && (
            <a className="text-link" href={p.link.href}>
              {p.link.label} →
            </a>
          )}
        </Reveal>
      </div>
    </article>
  );
}

// Compact preview for the home page, linking into the Projects page.
export function ProjectPreview({ p, i, large = false }) {
  const shot = p.images.find((img) => !img.phone);
  const href = `${pageHref("projects")}#${p.id}`;
  return (
    <Reveal as="article" className={large ? "preview preview--large" : "preview"} delay={i * 0.08}>
      <a href={href} className="preview-link" aria-labelledby={`pv-${p.id}`}>
        <div className="preview-img">
          <img src={shot.src} alt={shot.alt} loading="lazy" />
        </div>
        <div className="preview-text">
          <p className="eyebrow">
            <span className="n">{pad(i + 1)}</span> {p.kind}
          </p>
          <h3 id={`pv-${p.id}`} className="preview-title">
            {p.title}
          </h3>
          <span className="preview-more label">View project →</span>
        </div>
      </a>
    </Reveal>
  );
}
