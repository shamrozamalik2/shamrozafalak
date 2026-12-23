import Reveal from "./Reveal";
import ProjectScene from "./ProjectScene";
import { pageHref } from "../data/site";

// Home page: the picture carries the project, with its name and one sentence underneath.
export function ProjectCard({ p, size }) {
  return (
    <Reveal as="article" className={`work-card work-card--${size}`}>
      <a href={`${pageHref("projects")}#${p.id}`}>
        <ProjectScene p={p} />
        <div className="work-text">
          <h3 className="work-title">{p.title}</h3>
          <p>{p.short}</p>
        </div>
      </a>
    </Reveal>
  );
}

// Projects page: picture, then what it is on the left and what was built on the right.
export function ProjectStory({ p, eager }) {
  return (
    <article id={p.id} className="case" aria-labelledby={`proj-${p.id}`}>
      {p.scene && <ProjectScene p={p} eager={eager} />}
      <div className="case-grid">
        <div className="case-side">
          <h2 id={`proj-${p.id}`} className="case-title">
            {p.title}
          </h2>
          <dl className="case-meta">
            <div>
              <dt>Type</dt>
              <dd>{p.kind}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <div className="case-main">
          <p className="case-overview">{p.overview}</p>
          <h3 className="case-sub">What I built</h3>
          <ul className="case-list">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {p.challenges?.length > 0 && (
            <>
              <h3 className="case-sub">What made it hard</h3>
              <ul className="case-list">
                {p.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
          {p.note && <p className="muted">{p.note}</p>}
          {p.link && (
            <a className="btn btn-solid case-link" href={p.link.href}>
              {p.link.label}
            </a>
          )}
        </div>
      </div>
      {p.more && (
        <div className="case-more">
          {p.more.map((m) => (
            <Reveal as="figure" key={m.src}>
              <img src={m.src} alt={m.alt} width={m.w} height={m.h} loading="lazy" decoding="async" />
              <figcaption>{m.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      )}
    </article>
  );
}
