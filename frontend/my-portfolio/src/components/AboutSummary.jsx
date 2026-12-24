import deskPhoto from "../assets/workspace.webp";
import Reveal from "./Reveal";
import { STATS } from "../data/content";
import { ABOUT, pageHref } from "../data/site";

// Figures are Shamroza's own, from STATS in content.js; nothing here is made up.
const SHOWN = ["Experience", "Projects Delivered", "API Integrations"];
const stats = SHOWN.map((l) => STATS.find((s) => s.label === l)).filter(Boolean);

// Photo, statement and three figures. On Home it's a short summary that links on to the About page;
// on the About page (`full`) it tells the story instead.
export default function AboutSummary({ full = false, headingId = "about-h" }) {
  return (
    <section className="section" aria-labelledby={headingId}>
      <div className="wrap about2">
        <Reveal as="div" className="about2-photo">
          <img src={deskPhoto} alt="Shamroza Falak typing at her desk, code on one screen and the LevelUp logo on another" loading="lazy" width="1000" height="1000" />
        </Reveal>

        <div className="about2-copy">
          <h2 id={headingId} className="about2-title">
            {ABOUT.statement.before}
            {ABOUT.statement.em}
            {ABOUT.statement.after}
          </h2>
          <p>{full ? ABOUT.story[1] : ABOUT.approach}</p>
          {!full && (
            <a className="text-link" href={pageHref("about")}>
              More about me
            </a>
          )}
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <dt>{s.label}</dt>
                <dd>{s.value.replace(" Years", " yrs")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
