import { ArrowUpRight, Globe, Layers, Store, Workflow } from "lucide-react";
import portrait from "../assets/portrait-cutout.webp";
import ghlAppLogs from "../assets/work/ghl-app-execution-logs.webp";
import ghlWidget from "../assets/work/ghl-widget-store-locator.webp";
import ghlThemes from "../assets/work/ghl-theme-builder.webp";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import AboutSummary from "../components/AboutSummary";
import Reviews from "../components/Reviews";
import ContactForm from "../components/ContactForm";
import CircleBadge from "../components/ui/circle-badge";
import { Magnetic } from "../components/ui/magnetic";
import { RotatingText, RotatingTextContainer } from "../components/ui/rotating-text";
import StaggerText from "../components/ui/stagger-text";
import { CONTACT_INFO, TAGS } from "../data/content";
import { PBC } from "../data/probusiness";
import { INTRO, SERVICES, pageHref } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");
const ROTATING = ["SaaS products", "POS systems", "CRM dashboards", "GoHighLevel apps", "Business websites"];
const SERVICE_ICONS = { mern: Layers, saas: Store, ghl: Workflow, websites: Globe };
const contact = (label) => CONTACT_INFO.find((c) => c.label === label);
const projectsHref = (id) => `${pageHref("projects")}#${id}`;

// "Best project" gallery, real screenshots only: one large, then a 2×2 grid, each with a tag.
const GALLERY_MAIN = { src: PBC.images.dashboardMonth, alt: "ProBusinessCloud dashboard", tag: "SaaS · POS", title: "ProBusinessCloud", href: projectsHref("probusinesscloud") };
const GALLERY = [
  { src: PBC.images.posTerminal, alt: "ProBusinessCloud POS terminal", tag: "POS & billing", title: "ProBusinessCloud POS", href: PBC.path },
  { src: ghlAppLogs, alt: "Execution logs for a GoHighLevel Stripe app's custom actions", tag: "Marketplace app", title: "GoHighLevel marketplace apps", href: projectsHref("ghl-apps") },
  { src: ghlWidget, alt: "Store Locator widget with its editor and a live map", tag: "Custom widget", title: "Store Locator widget", href: projectsHref("ghl-widgets") },
  { src: ghlThemes, alt: "GoHighLevel theme picker", tag: "Themes", title: "GoHighLevel theme builder", href: projectsHref("ghl-themes") },
];

function GalleryTile({ item, large = false, delay = 0 }) {
  return (
    <Reveal as="article" className={large ? "gal-tile gal-tile--large" : "gal-tile"} delay={delay}>
      <a href={item.href} aria-label={`${item.title}: view project`}>
        <span className="gal-tag">{item.tag}</span>
        <img src={item.src} alt={item.alt} loading="lazy" />
        <span className="gal-title">{item.title}</span>
      </a>
    </Reveal>
  );
}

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
              <div className="hero-rotator" aria-label={`I build ${ROTATING.join(", ")}`}>
                <span aria-hidden="true">I build</span>
                <RotatingTextContainer text={ROTATING} duration={2200} y={-24} aria-hidden="true">
                  <RotatingText className="rot" />
                </RotatingTextContainer>
              </div>
              <Magnetic style={{ display: "block" }} strength={0.15}>
                <a className="pill-go" href="#home-contact">
                  Start a project with me
                  <span className="go" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </Magnetic>
            </div>

            <div className="hero-corner">
              <CircleBadge text="Based in Pakistan • Open to work • ">S</CircleBadge>
            </div>

            <ul className="hero-disc" aria-label="Disciplines">
              {INTRO.disciplines.map((d, i) => (
                <li key={d}>
                  <span className="n">/{pad(i + 1)}</span>
                  {d}
                </li>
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
            <p className="eyebrow">
              <span className="n">02</span> Services
            </p>
            <h2 id="home-services-h" className="svc2-title">
              Turning business problems into working software.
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
              const Icon = SERVICE_ICONS[s.id] ?? Layers;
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

      {/* Best project */}
      <section className="section" aria-labelledby="home-work-h">
        <div className="wrap">
          <div className="gal-head">
            <div>
              <p className="eyebrow">
                <span className="n">03</span> Projects
              </p>
              <h2 id="home-work-h" className="gal-heading">
                <StaggerText>Selected work</StaggerText>
              </h2>
            </div>
            <a className="text-link" href={pageHref("projects")}>
              All projects →
            </a>
          </div>
          <GalleryTile item={GALLERY_MAIN} large />
          <div className="gal-grid">
            {GALLERY.map((item, i) => (
              <GalleryTile key={item.title} item={item} delay={(i % 2) * 0.08} />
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
            <p className="eyebrow">
              <span className="n">05</span> Contact
            </p>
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
