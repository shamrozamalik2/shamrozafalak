import { ArrowUpRight, Boxes, Check, Globe, GraduationCap, Layers, ShoppingBag, Smartphone, Workflow } from "lucide-react";
import Reveal from "./Reveal";
import { EDUCATION, JOBS, VENTURE } from "../data/site";
import phoneShot from "../assets/pbc/mobile-dashboard.webp";
import deskShot from "../assets/pbc/dashboard.webp";

const ROLE_ICONS = {
  "MERN Stack": Layers,
  GoHighLevel: Workflow,
  "Mobile Apps": Smartphone,
  Shopify: ShoppingBag,
  WordPress: Globe,
  "SaaS Products": Boxes,
};

function RoleIcon({ role }) {
  const Icon = ROLE_ICONS[role.short] ?? Layers;
  return (
    <span className="xpc-icon" aria-hidden="true">
      <Icon size={20} />
    </span>
  );
}

function NowCard({ wide = false }) {
  return (
    <Reveal as="article" className={`xpc-now${wide ? " is-wide" : ""}`}>
      <div className="xpc-now-copy">
        <p className="xpc-tag">
          <span className="xpc-dot" aria-hidden="true" />
          Now
        </p>
        <h3 className="xpc-name">{VENTURE.place}</h3>
        <p className="xpc-title">{VENTURE.title}</p>
        <p>{VENTURE.note}</p>
        <a className="pill-go" href={VENTURE.href}>
          Read the case study
          <span className="go" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
      <div className="xpc-shot" aria-hidden="true">
        {wide ? (
          <img src={deskShot} alt="" width="1600" height="1000" loading="lazy" />
        ) : (
          <img src={phoneShot} alt="" width="600" height="1298" loading="lazy" />
        )}
      </div>
    </Reveal>
  );
}

function JobHead({ job }) {
  return (
    <header className="xpc-head">
      <h3 className="xpc-name">{job.company}</h3>
      <p className="xpc-tag">{job.period}</p>
    </header>
  );
}

function EducationCard() {
  return (
    <Reveal as="article" className="xpc-edu tone-dark">
      <span className="xpc-icon" aria-hidden="true">
        <GraduationCap size={20} />
      </span>
      <div>
        <p className="xpc-tag">Education</p>
        <h3 className="xpc-name">{EDUCATION.place}</h3>
      </div>
      <div>
        <p className="xpc-title">{EDUCATION.title}</p>
        <p className="muted">{EDUCATION.note}</p>
      </div>
    </Reveal>
  );
}

// Home: ProBusinessCloud beside the software-house years, with one line per role.
export function ExperienceSummary() {
  return (
    <div className="xpc-home">
      <NowCard />
      {JOBS.map((job) => (
        <Reveal as="article" key={job.company + job.period} className="xpc-job" delay={0.08}>
          <JobHead job={job} />
          <ul className="xpc-roles">
            {job.roles.map((r) => (
              <li key={r.role}>
                <RoleIcon role={r} />
                <h4>{r.role}</h4>
                <p className="muted">{r.summary}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
      <EducationCard />
    </div>
  );
}

// Experience page: the same entries with every role's work listed. Roles with the longest records
// come first, at double width.
export function ExperienceFull() {
  return (
    <div className="xpc-full">
      <NowCard wide />
      {JOBS.map((job) => {
        const isMain = (r) => r.points.length > 3;
        const roles = [...job.roles.filter(isMain), ...job.roles.filter((r) => !isMain(r))];
        return (
          <section key={job.company + job.period} className="xpc-years" aria-label={job.company}>
            <JobHead job={job} />
            <ul className="xpc-grid">
              {roles.map((r, i) => (
                <Reveal as="li" key={r.role} className={isMain(r) ? "xpc-role is-main" : "xpc-role"} delay={(i % 2) * 0.06}>
                  <RoleIcon role={r} />
                  <h4>{r.role}</h4>
                  <p className="muted">{r.summary}</p>
                  <ul className="xpc-points">
                    {(isMain(r) ? r.points : r.highlights).map((pt) => (
                      <li key={pt}>
                        <Check size={16} aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ul>
          </section>
        );
      })}
      <EducationCard />
    </div>
  );
}
