import { SKILLS } from "../data/site";

export default function Toolkit() {
  return (
    <section className="toolkit tone-dark" aria-labelledby="tools-h">
      <div className="wrap toolkit-in">
        <h2 id="tools-h" className="h2">
          The toolkit
        </h2>
        <dl className="toolkit-grid">
          {SKILLS.map((g) => (
            <div key={g.group}>
              <dt>{g.group}</dt>
              {g.items.map((t) => (
                <dd key={t}>{t}</dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
