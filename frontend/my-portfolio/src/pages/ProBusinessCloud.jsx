import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import MotionLayer from "../components/MotionLayer";
import Cursor from "../components/Cursor";
import NavPill from "../components/NavPill";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { BrowserFrame, PhoneFrame } from "../components/DeviceFrames";
import {
  PBC,
  PBC_ARCHITECTURE,
  PBC_CONTRIBUTION,
  PBC_FEATURES,
  PBC_MOBILE_POINTS,
  PBC_MODULES,
  PBC_PROBLEMS,
  PBC_SHOWCASE,
} from "../data/probusiness";

const pad = (n) => String(n).padStart(2, "0");
const moduleCount = PBC_MODULES.reduce((n, g) => n + g.items.length, 0);

function SectionHead({ eyebrow, title, id, children }) {
  return (
    <Reveal className="sec-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} data-split className="h2 max-w-[22ch]">
        {title}
      </h2>
      {children && <p className="lede">{children}</p>}
    </Reveal>
  );
}

function Hero() {
  return (
    <section id="top" className="cs-hero" aria-labelledby="cs-title">
      <div className="wrap">
        <Reveal className="cs-hero-copy">
          <a href="/#projects" className="cs-back label">
            <ArrowLeft size={14} aria-hidden="true" /> Portfolio
          </a>
          <p className="eyebrow">Case study · {PBC.category}</p>
          {/* <wbr> lets the name break between "ProBusiness" and "Cloud" on phones instead of shrinking. */}
          <h1 id="cs-title" className="cs-title">
            ProBusiness<wbr />
            Cloud
          </h1>
          <div className="cs-hero-cols">
            <div className="cs-hero-intro">
              <p className="cs-tagline">{PBC.tagline}</p>
              <p className="lede">{PBC.summary}</p>
            </div>
            <div className="cs-hero-facts">
              <dl className="cs-meta">
                <div>
                  <dt className="label">Role</dt>
                  <dd>{PBC.role}</dd>
                </div>
                <div>
                  <dt className="label">Platforms</dt>
                  <dd>{PBC.platforms}</dd>
                </div>
              </dl>

              <ul className="cs-tech" aria-label="Technologies">
                {PBC.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className="btns">
                <a className="btn btn-solid" href="#showcase">
                  Explore project <ArrowDown size={14} aria-hidden="true" />
                </a>
                <a className="btn" href="/#projects">
                  <ArrowLeft size={14} aria-hidden="true" /> Back to portfolio
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="cs-hero-visual" delay={0.15}>
          <BrowserFrame
            src={PBC.images.dashboardMonth}
            alt="ProBusinessCloud dashboard showing today's revenue, profit, orders, low-stock items and a monthly sales chart"
            label="Dashboard"
            eager
          />
          <PhoneFrame
            className="cs-hero-phone"
            src={PBC.images.mobileHome}
            alt="ProBusinessCloud mobile app home screen with today's revenue, orders, profit and low stock"
          />
          <p className="frame-cap">Real screenshots · demo data</p>
        </Reveal>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section className="section" aria-labelledby="cs-overview">
      <div className="wrap cs-split">
        <SectionHead eyebrow="Overview" id="cs-overview" title="Built for the shop counter and the back office." />
        <Reveal className="cs-overview-body">
          <p className="cs-body">{PBC.description}</p>
          <p className="cs-body">
            Instead of stitching together separate tools for billing, stock, purchasing and payroll, a business runs
            everything from one login, on the web at the counter or from a phone on the move.
          </p>
          <div className="cs-modules">
            <p className="label">
              {moduleCount} modules, grouped as in the app
            </p>
            <div className="cs-module-grid">
              {PBC_MODULES.map((g) => (
                <div key={g.group}>
                  <p className="cs-module-group">{g.group}</p>
                  <ul>
                    {g.items.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <section className="section" aria-labelledby="cs-problems">
      <div className="wrap">
        <SectionHead eyebrow="Problem & solution" id="cs-problems" title="Five daily headaches, one system." />
        <div className="cs-ps">
          <div className="cs-ps-head label" aria-hidden="true">
            <span>Area</span>
            <span>The problem</span>
            <span>How ProBusinessCloud handles it</span>
          </div>
          {PBC_PROBLEMS.map((p) => (
            <Reveal key={p.area} className="cs-ps-row">
              <h3 className="cs-ps-area">{p.area}</h3>
              <p className="cs-ps-problem">
                <span className="label cs-ps-tag">Problem</span>
                {p.problem}
              </p>
              <p className="cs-ps-solution">
                <span className="label cs-ps-tag">Solution</span>
                {p.solution}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="section" aria-labelledby="cs-showcase">
      <div className="wrap">
        <SectionHead eyebrow="Product showcase" id="cs-showcase" title="Inside the product.">
          Real screenshots from the product, with demo data. Customers' names and phone numbers are blurred.
        </SectionHead>

        <div className="cs-shows">
          {PBC_SHOWCASE.map((s, i) => (
            <article key={s.id} className="cs-show" aria-labelledby={`show-${s.id}`}>
              <Reveal className="cs-show-copy">
                <p className="label">
                  <b>{pad(i + 1)}</b> / {pad(PBC_SHOWCASE.length + 1)}
                </p>
                <h3 id={`show-${s.id}`} className="cs-h3">
                  {s.title}
                </h3>
                <p className="cs-body">{s.text}</p>
                <ul className="role-hl">
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="cs-show-visual" delay={0.1}>
                <BrowserFrame
                  src={s.image}
                  alt={s.image ? `ProBusinessCloud ${s.title.toLowerCase()} screen` : undefined}
                  label={s.title}
                  caption={s.image ? s.caption : "Placeholder · real screenshot to be added"}
                />
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mobile() {
  return (
    <section id="mobile" className="section" aria-labelledby="cs-mobile">
      <div className="wrap cs-mobile">
        <Reveal className="cs-mobile-visual">
          <PhoneFrame
            src={PBC.images.mobileHome}
            alt="ProBusinessCloud Flutter app home screen: today's revenue marked Live, orders, profit, low stock and a 7-day sales analysis"
            caption="Flutter app, home screen · demo data"
          />
        </Reveal>
        <div className="cs-mobile-copy">
          <p className="label">
            <b>{pad(PBC_SHOWCASE.length + 1)}</b> / {pad(PBC_SHOWCASE.length + 1)}
          </p>
          <SectionHead eyebrow="Mobile application" id="cs-mobile" title="The business, in your pocket.">
            A Flutter app on the same API as the web app, so owners can check the day and sell from a phone.
          </SectionHead>
          <Reveal as="div">
            <ul className="role-hl">
              {PBC_MOBILE_POINTS.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section" aria-labelledby="cs-features">
      <div className="wrap">
        <SectionHead eyebrow="Key features" id="cs-features" title="What it does, at a glance." />
        <ul className="cs-features">
          {PBC_FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal as="li" key={f.title} className="cs-feature" delay={(i % 3) * 0.06}>
                <Icon size={20} aria-hidden="true" className="cs-feature-icon" />
                <h3 className="cs-feature-title">{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section className="section" aria-labelledby="cs-arch">
      <div className="wrap cs-split">
        <SectionHead eyebrow="Technical architecture" id="cs-arch" title="One API, two apps.">
          The React web app and the Flutter mobile app talk to the same Node.js and Express REST API, which reads and
          writes MongoDB. I built every layer.
        </SectionHead>
        <Reveal className="cs-arch" aria-label="Architecture: React web app and Flutter mobile app, to a Node.js and Express REST API, to MongoDB">
          {PBC_ARCHITECTURE.map((tier, i) => (
            <div key={tier.layer} className="cs-tier">
              <p className="label cs-tier-name">{tier.layer}</p>
              <div className="cs-tier-nodes">
                {tier.items.map((n) => (
                  <div key={n.name} className="cs-node">
                    <span className="cs-node-name">{n.name}</span>
                    <span className="cs-node-tech">{n.tech}</span>
                  </div>
                ))}
              </div>
              {i < PBC_ARCHITECTURE.length - 1 && <span className="cs-link" aria-hidden="true" />}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Contribution() {
  return (
    <section className="section" aria-labelledby="cs-contrib">
      <div className="wrap">
        <SectionHead eyebrow="My contribution" id="cs-contrib" title={`${PBC.role}.`} />
        <ul className="cs-contrib">
          {PBC_CONTRIBUTION.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal as="li" key={c.title} className="cs-contrib-row" delay={(i % 2) * 0.06}>
                <Icon size={18} aria-hidden="true" className="cs-feature-icon" />
                <div>
                  <h3 className="cs-feature-title">{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section cs-cta" aria-labelledby="cs-cta">
      <Reveal className="wrap cs-cta-in">
        <p className="eyebrow">Next project</p>
        <h2 id="cs-cta" data-split className="cs-cta-title">
          Have a business software idea?
        </h2>
        <p className="lede">Let's turn your business idea into a powerful digital solution.</p>
        <div className="btns">
          <a className="btn btn-solid" href="/#contact">
            Let's work together <ArrowRight size={14} aria-hidden="true" />
          </a>
          <a className="btn" href="/#projects">
            More work
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default function ProBusinessCloudPage() {
  return (
    <>
      <MotionLayer />
      <Cursor />
      <NavPill base="/" />
      <main>
        <Hero />
        <Overview />
        <ProblemSolution />
        <Showcase />
        <Mobile />
        <Features />
        <Architecture />
        <Contribution />
        <FinalCta />
      </main>
      <Footer base="/" />
    </>
  );
}
