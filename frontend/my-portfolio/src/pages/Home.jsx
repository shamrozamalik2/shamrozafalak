import { ArrowUpRight } from "lucide-react";
import portrait from "../assets/portrait-cutout.webp";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import AboutSummary from "../components/AboutSummary";
import Reviews from "../components/Reviews";
import ContactForm from "../components/ContactForm";
import { ProjectCard } from "../components/Project";
import { Magnetic } from "../components/ui/magnetic";
import StaggerText from "../components/ui/stagger-text";
import { CONTACT_INFO, TAGS } from "../data/content";
import { HOME_WORK, INTRO, SERVICES, pageHref } from "../data/site";

const WORK_SIZES = ["wide", "major", "minor", "wide"];
const contact = (label) => CONTACT_INFO.find((c) => c.label === label);

// Home follows the Charlotte reference section by section. Its blog section is left out: there are
// no posts to show, and none are invented.
export default function Home() {
  return (
    <Layout current="home">
      {/* Hero */}
      <section id="top" aria-labelledby="hero-h">
        <div className="hero-card tone-dark">
          <div className="wrap hero-inner">
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-sun" />
              <img className="hero-photo" src={portrait} alt="" width="543" height="542" fetchPriority="high" />
            </div>

            <div className="hero-left">
              <h1 id="hero-h">
                <span className="hero-hey">Hey, I'm Shamroza Falak</span>
                <span className="hero-role">
                  <StaggerText>Full-stack</StaggerText>
                  <br />
                  <StaggerText delay={0.12}>developer</StaggerText>
                </span>
              </h1>
            </div>

            <div className="hero-right">
              <Reveal as="p" className="hero-intro">
                {INTRO.text}
              </Reveal>
              <Magnetic style={{ display: "block" }} strength={0.15}>
                <a className="pill-go" href="#home-contact">
                  Start a project with me
                  <span className="go" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </Magnetic>
            </div>

            <ul className="hero-disc" aria-label="Disciplines">
              {INTRO.disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="stack-band" aria-label="Tools I build with">
          <div className="stack-track" aria-hidden="true">
            {[...TAGS, ...TAGS].map((t, i) => (
              <span key={i} className="stack-item">
                {t}
              </span>
            ))}
          </div>
          <p className="sr-only">Tools: {TAGS.join(", ")}</p>
        </div>
      </section>

      {/* About */}
      <AboutSummary />

      {/* Services */}
      <section className="section svc-home" aria-labelledby="home-services-h">
        <div className="wrap svc-home-grid">
          <div className="svc-home-intro">
            <h2 id="home-services-h" className="h2">
              Turning business problems into working software
            </h2>
            <a className="pill-go pill-go--dark" href={pageHref("services")}>
              All services
              <span className="go" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </div>
          <ul className="svc-home-list">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a href={`${pageHref("services")}#${s.id}`}>
                  <span className="svc-home-name">{s.title}</span>
                  <span className="svc-home-text">{s.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selected work */}
      <section className="section" aria-labelledby="home-work-h">
        <div className="wrap">
          <div className="work-head">
            <h2 id="home-work-h" className="h2">
              Selected work
            </h2>
            <a className="text-link" href={pageHref("projects")}>
              All projects
            </a>
          </div>
          <div className="work-grid">
            {HOME_WORK.map((p, i) => (
              <ProjectCard key={p.id} p={p} size={WORK_SIZES[i]} />
            ))}
          </div>
        </div>
      </section>

      {/* Purpose band */}
      <section className="purpose" aria-labelledby="purpose-h">
        <div className="wrap purpose-in">
          <img className="purpose-photo" src={portrait} alt="" aria-hidden="true" loading="lazy" width="543" height="542" />
          <div className="purpose-copy">
            <h2 id="purpose-h" className="purpose-title">
              <StaggerText>Building with purpose</StaggerText>
            </h2>
            <p>
              From the first conversation to a deployed product, I build software that fits how a business actually
              works: reliable, maintainable and ready for real traffic.
            </p>
            <a className="pill-go" href="#home-contact">
              Start a project
              <span className="go" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Words from clients (real reviews from the API) */}
      <Reviews />

      {/* Contact */}
      <section id="home-contact" className="section home-contact" aria-labelledby="home-contact-h">
        <div className="wrap hc-grid">
          <Reveal as="div" className="hc-copy">
            <h2 id="home-contact-h" className="hc-title">
              Fill out the form to get in touch
            </h2>
            <dl className="hc-list">
              <div>
                <dt className="label">Phone</dt>
                <dd>
                  <a href={contact("Phone").href}>{contact("Phone").val}</a>
                </dd>
              </div>
              <div>
                <dt className="label">Email</dt>
                <dd>
                  <a href={contact("Email").href}>{contact("Email").val}</a>
                </dd>
              </div>
              <div>
                <dt className="label">Location</dt>
                <dd>{contact("Location").val}</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal as="div" className="hc-form" delay={0.1}>
            <ContactForm idPrefix="hc" showServices={false} />
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
