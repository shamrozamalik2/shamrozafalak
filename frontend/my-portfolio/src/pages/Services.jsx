import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reveal from "../components/Reveal";
import { PROCESS, PROJECT_DETAILS, SERVICES, pageHref } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");
const workTitle = (id) => PROJECT_DETAILS.find((p) => p.id === id)?.title;

export default function Services() {
  return (
    <Layout current="services">
      <PageHead
        index="04"
        name="Services"
        title={{ before: "Four kinds of work, done ", em: "properly." }}
        lede="Each one is something I've built in production. Pick the one closest to your problem, or tell me about it and we'll work out the right shape together."
      />

      <section className="section section--flush" aria-label="Services">
        <div className="wrap">
          {SERVICES.map((s, i) => (
            <article key={s.id} id={s.id} className="svc" aria-labelledby={`svc-${s.id}`}>
              <Reveal as="div" className="svc-head">
                <span className="svc-num">{pad(i + 1)}</span>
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
                      {workTitle(s.work)} →
                    </a>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="process-h">
        <div className="wrap">
          <div className="sec-head-split">
            <div>
              <p className="eyebrow">
                <span className="n">05</span> Process
              </p>
              <h2 id="process-h" className="h2">
                How a project <em>moves.</em>
              </h2>
            </div>
            <p className="lede">Four steps, in order. Each one ends with something you can see before the next begins.</p>
          </div>
          <ol className="steps">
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

    </Layout>
  );
}
