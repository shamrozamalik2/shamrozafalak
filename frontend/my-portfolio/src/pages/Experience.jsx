import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reveal from "../components/Reveal";
import { EDUCATION, JOBS, SKILLS, VENTURE, pageHref } from "../data/site";

// Certifications are left out until real ones are provided: none are on record.
export default function Experience() {
  return (
    <Layout current="experience">
      <PageHead
        index="05"
        name="Experience"
        title={{ before: "Where the work ", em: "happened." }}
        lede="Client work at a software house, the product I run today, where it started, and the tools I use."
      />

      <section className="section" aria-labelledby="work-xp-h">
        <div className="wrap">
          <h2 id="work-xp-h" className="sr-only">
            Professional experience
          </h2>
          <ol className="xp-list">
            <Reveal as="li" className="xp-item">
              <p className="xp-when">Now</p>
              <div className="xp-main">
                <h3 className="xp-place">{VENTURE.place}</h3>
                <p className="xp-role">{VENTURE.title}</p>
                <p className="muted">{VENTURE.note}</p>
                <a className="text-link justify-self-start" href={VENTURE.href}>
                  Read the case study →
                </a>
              </div>
            </Reveal>

            {JOBS.map((j) => (
              <Reveal as="li" key={j.company + j.period} className="xp-item">
                <p className="xp-when">{j.period}</p>
                <div className="xp-main">
                  <h3 className="xp-place">{j.company}</h3>
                  <div className="xp-roles">
                    {j.roles.map((r) => (
                      <div key={r.role} className="xp-role-block">
                        <h4 className="xp-role">{r.role}</h4>
                        <ul className="dash-list">
                          {(r.points.length ? r.points : r.highlights ?? []).map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal as="li" className="xp-item">
              <p className="xp-when">Education</p>
              <div className="xp-main">
                <h3 className="xp-place">{EDUCATION.place}</h3>
                <p className="xp-role">{EDUCATION.title}</p>
                <p className="muted">{EDUCATION.note}</p>
              </div>
            </Reveal>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-h">
        <div className="wrap skills-grid">
          <div>
            <p className="eyebrow">
              <span className="n">02</span> Technical skills
            </p>
            <h2 id="skills-h" className="h2">
              The <em>toolkit.</em>
            </h2>
          </div>
          <dl className="skills">
            {SKILLS.filter((g) => g.items.length).map((g) => (
              <Reveal as="div" key={g.group} className="skill-row">
                <dt className="label">{g.group}</dt>
                <dd>{g.items.join(", ")}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="section next-band" aria-label="Next">
        <div className="wrap next-row">
          <a href={pageHref("projects")} className="next-link">
            <span className="label">See it in practice</span>
            <span className="next-title">Projects →</span>
          </a>
          <a href={pageHref("contact")} className="next-link">
            <span className="label">Or</span>
            <span className="next-title">Start a project →</span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
