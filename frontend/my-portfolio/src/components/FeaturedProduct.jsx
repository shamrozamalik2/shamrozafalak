import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { BrowserFrame, PhoneFrame } from "./DeviceFrames";
import { PBC } from "../data/probusiness";

// Home-page spotlight for ProBusinessCloud. Same structure as the case-study hero (full-width title,
// two columns of copy, full-width screenshots), so the title always fits and nothing overlaps.
export default function FeaturedProduct() {
  return (
    <section id="product" className="section fp" aria-labelledby="product-h">
      <div className="wrap">
        <Reveal className="cs-hero-copy">
          <p className="eyebrow">Featured product</p>
          {/* <wbr> lets the name break between "ProBusiness" and "Cloud" on phones instead of shrinking. */}
          <h2 id="product-h" className="cs-title">
            ProBusiness<wbr />
            Cloud
          </h2>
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
                <a className="btn btn-solid" href={PBC.path}>
                  View case study <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="cs-hero-visual" delay={0.12}>
          <a href={PBC.path} className="fp-visual-link" aria-label={`Open the ${PBC.name} case study`}>
            <BrowserFrame
              src={PBC.images.dashboardMonth}
              alt="ProBusinessCloud dashboard with today's revenue, profit, orders and low-stock items"
              label="Dashboard"
            />
            <PhoneFrame className="cs-hero-phone" src={PBC.images.mobileHome} alt="ProBusinessCloud mobile app home screen" />
          </a>
          <p className="frame-cap">Real screenshots · demo data</p>
        </Reveal>
      </div>
    </section>
  );
}
