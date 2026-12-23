import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reviews from "../components/Reviews";
import { ProjectStory } from "../components/Project";
import { PROJECT_DETAILS } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");

export default function Projects() {
  return (
    <Layout current="projects">
      <PageHead
        index="03"
        name="Projects"
        title={{ before: "Products and tools, ", em: "shipped", after: " and running." }}
        lede="A business platform of my own, the CRM apps, widgets and themes I build on GoHighLevel, and client websites. Real screenshots, with demo data."
      >
        <nav aria-label="Projects on this page">
          <ol className="proj-index">
            {PROJECT_DETAILS.map((p, i) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <span className="label">{pad(i + 1)}</span> {p.title}
                  {p.status === "soon" && <span className="label"> · soon</span>}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHead>

      <section className="section section--flush" aria-label="Project case studies">
        <div className="wrap">
          {PROJECT_DETAILS.map((p, i) => (
            <ProjectStory key={p.id} p={p} i={i} />
          ))}
        </div>
      </section>

      <Reviews />
    </Layout>
  );
}
