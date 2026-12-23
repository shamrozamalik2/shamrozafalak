import { ArrowUpRight, Globe, Layers, Store, Workflow } from "lucide-react";
import portrait from "../assets/portrait-cutout.webp";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import AboutSummary from "../components/AboutSummary";
import Reviews from "../components/Reviews";
import ContactForm from "../components/ContactForm";
import ProjectCards from "../components/Project";
import ProcessSteps from "../components/ProcessSteps";
import Faq from "../components/Faq";
import { Magnetic } from "../components/ui/magnetic";
import StaggerText from "../components/ui/stagger-text";
import { CONTACT_INFO, TAGS } from "../data/content";
import { EDUCATION, INTRO, JOBS, SERVICES, SKILLS, VENTURE, pageHref } from "../data/site";

const SERVICE_ICONS = { mern: Layers, saas: Store, ghl: Workflow, websites: Globe };
const contact = (label) => CONTACT_INFO.find((c) => c.label === label);

// Home follows the Charlotte reference, with process, toolkit, experience and FAQ added. Its blog
// section is left out: there are no posts to show, and none are invented.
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

      {/* Services: intro on the left, 2×2 cards on the right, the first in orange */}
      <section className="section" aria-labelledby="home-services-h">
        <div className="wrap svc2">
          <Reveal as="div" className="svc2-intro">
            <h2 id="home-services-h" className="svc2-title">
              Turning business problems into working software
            </h2>
            <p className="muted">
              Helping businesses run on systems built for the way they work: SaaS and POS platforms, CRM integrations and
              fast websites.
            </p>
            <a className="pill-go pill-go--dark" href={pageHref("services")}>
              All services
              <span className="go" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </a>
          </Reveal>
          <ul className="svc2-grid">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.id];
              return (
                <Reveal as="li" key={s.id} className={i === 0 ? "svc2-card is-accent" : "svc2-card"} delay={i * 0.06}>
                  <a href={`${pageHref("services")}#${s.id}`}>
                    <span className="svc2-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="svc2-name">{s.title}</span>
                    <span className="svc2-text">{s.short}</span>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Selected work */}
      <section className="section home-work" aria-labelledby="home-work-h">
        <div className="wrap">
          <div className="work-head">
            <h2 id="home-work-h" className="h2">
              Selected work
            </h2>
            <a className="text-link" href={pageHref("projects")}>
              All projects
            </a>
          </div>
          <ProjectCards />
        </div>
      </section>

      <ProcessSteps />

      {/* Toolkit */}
      <section className="toolkit tone-dark" aria-labelledby="home-tools-h">
        <div className="wrap toolkit-in">
          <h2 id="home-tools-h" className="h2">
            The toolkit
          </h2>
          <dl className="toolkit-grid">
            {SKILLS.map((g) => (
              <div key={g.group}>
                <dt>{g.group}</dt>
                {g.items.map((t) => (
                  <dd key={t}>{t}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Experience */}
      <section className="section" aria-labelledby="home-xp-h">
        <div className="wrap">
          <div className="work-head">
            <h2 id="home-xp-h" className="h2">
              Experience
            </h2>
            <a className="text-link" href={pageHref("experience")}>
              Full experience
            </a>
          </div>
          <ol className="hxp">
            <li>
              <p className="hxp-when">Now</p>
              <h3 className="hxp-place">{VENTURE.place}</h3>
              <div className="hxp-text">
                <p>{VENTURE.title}</p>
                <p className="muted">{VENTURE.note}</p>
              </div>
            </li>
            {JOBS.map((j) => (
              <li key={j.company + j.period}>
                <p className="hxp-when">{j.period}</p>
                <h3 className="hxp-place">{j.company}</h3>
                <div className="hxp-text">
                  <p>Developer</p>
                  <p className="muted">Worked across {j.roles.map((r) => r.short).join(", ")}.</p>
                </div>
              </li>
            ))}
            <li>
              <p className="hxp-when">Education</p>
              <h3 className="hxp-place">{EDUCATION.place}</h3>
              <div className="hxp-text">
                <p>{EDUCATION.title}</p>
                <p className="muted">{EDUCATION.note}</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <Faq />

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
