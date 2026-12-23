import officePhoto from "../assets/portrait.webp";
import Reveal from "./Reveal";
import TextReveal from "./ui/text-reveal";
import { CONTACT_INFO, STATS } from "../data/content";
import { ABOUT, pageHref } from "../data/site";

const location = CONTACT_INFO.find((c) => c.label === "Location")?.val;
// Figures are Shamroza's own, from STATS in content.js; nothing here is made up.
const SHOWN = ["Experience", "Projects Delivered", "API Integrations"];
const stats = SHOWN.map((l) => STATS.find((s) => s.label === l)).filter(Boolean);

// Charlotte-style about block: photo, statement, chips and three figures. On Home it's a short
// summary that links on to the About page (`full` = false); on the About page it shows the full story.
export default function AboutSummary({ full = false, index = "01", label = "About", headingId = "about-h" }) {
  return (
    <section className="section" aria-labelledby={headingId}>
      <div className="wrap about2">
        <Reveal as="div" className="about2-figure">
          <div className="about2-photo">
            <img src={officePhoto} alt="Shamroza Falak at the LevelUp Marketplace office" loading="lazy" width="941" height="1672" />
          </div>
        </Reveal>

        <div className="about2-copy">
          <p className="eyebrow">
            <span className="n">{index}</span> {label}
          </p>
          <h2 id={headingId} className="about2-title">
            {ABOUT.statement.before}
            <em>{ABOUT.statement.em}</em>
            {ABOUT.statement.after}
          </h2>
          <TextReveal text={ABOUT.approach} />
          {full && ABOUT.story.map((t) => <Reveal as="p" key={t.slice(0, 24)}>{t}</Reveal>)}
          <Reveal as="div" className="chips">
            <span className="chip chip--accent">Understand → Build → Ship</span>
            <span className="chip chip--dark">Working worldwide</span>
            <span className="chip">{location}</span>
          </Reveal>
          <Reveal as="dl" className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <dt className="label">{s.label}</dt>
                <dd className="stat-n">{s.value.replace(" Years", " yrs")}</dd>
              </div>
            ))}
          </Reveal>
          {!full && (
            <a className="text-link" href={pageHref("about")}>
              More about me →
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
