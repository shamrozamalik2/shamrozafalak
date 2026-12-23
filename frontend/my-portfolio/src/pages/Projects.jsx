import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reviews from "../components/Reviews";
import { ProjectStory } from "../components/Project";
import { PROJECT_DETAILS } from "../data/site";

const ready = PROJECT_DETAILS.filter((p) => p.status !== "soon");
const soon = PROJECT_DETAILS.filter((p) => p.status === "soon");

export default function Projects() {
  return (
    <Layout current="projects">
      <PageHead
        title={{ before: "Products and tools, ", em: "shipped", after: " and running." }}
        lede="A business platform of my own, the CRM apps, widgets and themes I build on GoHighLevel, and client websites. Real screenshots, with demo data."
      />

      <section className="section section--flush" aria-label="Projects">
        <div className="wrap cases">
          {ready.map((p, i) => (
            <ProjectStory key={p.id} p={p} eager={i === 0} />
          ))}
          {soon.map((p) => (
            <article key={p.id} id={p.id} className="case-soon">
              <h2 className="case-title">{p.title}</h2>
              <p className="muted">{p.kind}. Case study in preparation.</p>
            </article>
          ))}
        </div>
      </section>

      <Reviews />
    </Layout>
  );
}
