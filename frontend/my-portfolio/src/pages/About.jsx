import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reveal from "../components/Reveal";
import AboutSummary from "../components/AboutSummary";
import { ABOUT, EDUCATION, PROCESS, VENTURE, pageHref } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");

export default function About() {
  return (
    <Layout current="about">
      <PageHead
        title={{ before: "A developer for the businesses ", em: "behind", after: " the software." }}
        lede={ABOUT.story[0]}
      />

      <AboutSummary full headingId="story-h" />

      <section className="section" aria-labelledby="edu-h">
        <div className="wrap journey">
          <div className="journey-col">
            <h2 id="edu-h" className="h3">
              {EDUCATION.title}, {EDUCATION.place}
            </h2>
            <p className="muted">{EDUCATION.note}</p>
          </div>
          <div className="journey-col">
            <h2 className="h3">
              {VENTURE.title}, {VENTURE.place}
            </h2>
            <p className="muted">{VENTURE.note}</p>
            <a className="text-link justify-self-start" href={VENTURE.href}>
              Read the case study
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-h">
        <div className="wrap approach-grid">
          <div className="approach-copy">
            <h2 id="approach-h" className="h2">
              How I work.
            </h2>
            <p className="lede">{ABOUT.approach}</p>
          </div>
          <ol className="steps steps--stack">
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.title} className="step" delay={i * 0.06}>
                <p className="label">Step {pad(i + 1)}</p>
                <h3 className="step-title">{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section next-band" aria-label="Next">
        <div className="wrap next-row">
          <a href={pageHref("experience")} className="next-link">
            <span className="label">Next</span>
            <span className="next-title">Experience & skills</span>
          </a>
          <a href={pageHref("projects")} className="next-link">
            <span className="label">Or</span>
            <span className="next-title">See the projects</span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
