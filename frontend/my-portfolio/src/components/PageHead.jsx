import Reveal from "./Reveal";

// Opening block for the inner pages: a compact version of the Home hero card (dark, rounded foot,
// the orange sun in the corner) with the page index and name, the title, and a short lede on the right. `title` is { before, em, after } so one word can be set in italic.
export default function PageHead({ index, name, title, lede, children }) {
  return (
    <section id="top" className="page-head tone-dark" aria-labelledby="page-h">
      <div className="wrap">
        <p className="page-crumb label">
          <span>{index}</span>
          <span>{name}</span>
        </p>
        <div className="page-head-grid">
          <Reveal as="div">
            <h1 id="page-h" className="page-title">
              {title.before}
              {title.em && <em>{title.em}</em>}
              {title.after}
            </h1>
          </Reveal>
          {(lede || children) && (
            <Reveal as="div" className="page-lede" delay={0.1}>
              {lede && <p className="lede">{lede}</p>}
              {children}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
