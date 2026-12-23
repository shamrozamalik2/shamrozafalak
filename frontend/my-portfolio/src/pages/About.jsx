import deskPhoto from "../assets/workspace.webp";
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
        index="02"
        name="About"
        title={{ before: "A developer for the businesses ", em: "behind", after: " the software." }}
        lede={ABOUT.story[0]}
      />

      <AboutSummary full index="01" label="My story" headingId="story-h" />

      <section className="section" aria-labelledby="edu-h">
        <div className="wrap journey">
          <div className="journey-col">
            <p className="eyebrow">
              <span className="n">02</span> Education
            </p>
            <h2 id="edu-h" className="h3-serif">
              {EDUCATION.title}, <em>{EDUCATION.place}</em>
            </h2>
            <p className="muted">{EDUCATION.note}</p>
          </div>
          <div className="journey-col">
            <p className="eyebrow">
              <span className="n">03</span> Today
            </p>
            <h2 className="h3-serif">
              {VENTURE.title}, <em>{VENTURE.place}</em>
            </h2>
            <p className="muted">{VENTURE.note}</p>
            <a className="text-link justify-self-start" href={VENTURE.href}>
              Read the case study →
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-h">
        <div className="wrap approach-grid">
          <div className="approach-copy">
            <p className="eyebrow">
              <span className="n">04</span> Working approach
            </p>
            <h2 id="approach-h" className="h2">
              How I <em>work.</em>
            </h2>
            <p className="lede">{ABOUT.approach}</p>
            <Reveal as="figure" className="approach-photo">
              <img src={deskPhoto} alt="Shamroza typing at her desk, code on one screen and the LevelUp logo on another" loading="lazy" width="1000" height="1000" />
            </Reveal>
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
            <span className="next-title">Experience & skills →</span>
          </a>
          <a href={pageHref("projects")} className="next-link">
            <span className="label">Or</span>
            <span className="next-title">See the projects →</span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
