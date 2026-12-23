import Reveal from "./Reveal";

// Opening block for the inner pages: a compact version of the Home hero card, with the same sun
// hanging from its top edge. `title` is { before, em, after }.
export default function PageHead({ title, lede }) {
  return (
    <section id="top" className="page-head tone-dark" aria-labelledby="page-h">
      <div className="wrap page-head-grid">
        <h1 id="page-h" className="page-title">
          {title.before}
          {title.em}
          {title.after}
        </h1>
        {lede && (
          <Reveal as="p" className="lede" delay={0.1}>
            {lede}
          </Reveal>
        )}
      </div>
    </section>
  );
}
