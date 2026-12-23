import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reviews from "../components/Reviews";
import ProjectCards from "../components/Project";
import { SOON_PROJECTS } from "../data/site";

export default function Projects() {
  return (
    <Layout current="projects">
      <PageHead
        title={{ before: "Products and tools, ", em: "shipped", after: " and running." }}
        lede="A business platform of my own, the CRM apps, widgets and themes I build on GoHighLevel, mobile apps and client websites."
      />

      <section className="section section--flush" aria-label="Projects">
        <div className="wrap">
          <ProjectCards detailed />
          {SOON_PROJECTS.map((p) => (
            <p key={p.id} id={p.id} className="psoon">
              <b>{p.title}</b> {p.kind}. Case study in preparation.
            </p>
          ))}
        </div>
      </section>

      <Reviews />
    </Layout>
  );
}
