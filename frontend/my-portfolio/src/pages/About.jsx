import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import ProcessSteps from "../components/ProcessSteps";
import AboutSummary from "../components/AboutSummary";
import { ABOUT, EDUCATION, VENTURE, pageHref } from "../data/site";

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

      <ProcessSteps title="How I work" lede={ABOUT.approach} />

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
