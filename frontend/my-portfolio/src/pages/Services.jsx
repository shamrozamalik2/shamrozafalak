import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reveal from "../components/Reveal";
import ProcessSteps from "../components/ProcessSteps";
import Faq from "../components/Faq";
import { PROJECT_DETAILS, SERVICES, pageHref } from "../data/site";

const workTitle = (id) => PROJECT_DETAILS.find((p) => p.id === id)?.title;

export default function Services() {
  return (
    <Layout current="services">
      <PageHead
        title={{ before: "Four kinds of work, done ", em: "properly." }}
        lede="Each one is something I've built in production. Pick the one closest to your problem, or tell me about it and we'll work out the right shape together."
      />

      <section className="section section--flush" aria-label="Services">
        <div className="wrap">
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} className="svc" aria-labelledby={`svc-${s.id}`}>
              <Reveal as="div" className="svc-head">
                <h2 id={`svc-${s.id}`} className="svc-name">
                  {s.title}
                </h2>
              </Reveal>
              <Reveal as="div" className="svc-body" delay={0.06}>
                <p className="svc-text">{s.text}</p>
                <div className="svc-cols">
                  <div>
                    <h3 className="label">What you get</h3>
                    <ul className="dash-list">
                      {s.deliver.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label">Tools</h3>
                    <p className="svc-tools">{s.tools.join(" · ")}</p>
                    <h3 className="label" style={{ marginTop: 18 }}>
                      Related work
                    </h3>
                    <a className="text-link" href={`${pageHref("projects")}#${s.work}`}>
                      {workTitle(s.work)}
                    </a>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <ProcessSteps />

      <Faq />
    </Layout>
  );
}
