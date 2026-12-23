import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Toolkit from "../components/Toolkit";
import { ExperienceFull } from "../components/ExperienceCards";
import { pageHref } from "../data/site";

// Certifications are left out until real ones are provided: none are on record.
export default function Experience() {
  return (
    <Layout current="experience">
      <PageHead
        title={{ before: "Where the work ", em: "happened." }}
        lede="Client work at a software house, the product I run today, where it started, and the tools I use."
      />

      <section className="section" aria-labelledby="work-xp-h">
        <div className="wrap">
          <h2 id="work-xp-h" className="sr-only">
            Professional experience
          </h2>
          <ExperienceFull />
        </div>
      </section>

      <Toolkit />

      <section className="section next-band" aria-label="Next">
        <div className="wrap next-row">
          <a href={pageHref("projects")} className="next-link">
            <span className="label">See it in practice</span>
            <span className="next-title">Projects</span>
          </a>
          <a href={pageHref("contact")} className="next-link">
            <span className="label">Or</span>
            <span className="next-title">Start a project</span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
