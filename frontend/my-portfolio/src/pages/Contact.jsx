import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import PageHead from "../components/PageHead";
import Reveal from "../components/Reveal";
import { CONTACT_INFO, SOCIALS } from "../data/content";
import ContactForm from "../components/ContactForm";
import SocialIcon from "../components/SocialIcon";

const contact = (label) => CONTACT_INFO.find((c) => c.label === label);
const email = contact("Email");
const phone = contact("Phone");
const location = contact("Location");
const response = contact("Response Time");

// Pakistan has a single time zone, so clients abroad can see Shamroza's local time.
const formatLocalTime = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date());

function LocalTime() {
  const [time, setTime] = useState(formatLocalTime);
  useEffect(() => {
    const id = setInterval(() => setTime(formatLocalTime()), 30_000);
    return () => clearInterval(id);
  }, []);
  return <time>{time} PKT</time>;
}

export default function Contact() {
  const details = [
    { label: "Email", node: <a href={email.href}>{email.val}</a> },
    { label: "Phone", node: <a href={phone.href}>{phone.val}</a> },
    { label: "Based in", node: location.val },
    { label: "Local time", node: <LocalTime /> },
    { label: "Replies", node: response.val },
  ];

  return (
    <Layout current="contact">
      <PageHead
        title={{ before: "Tell me what you're ", em: "building." }}
        lede="Freelance projects, full-time roles and collaborations. Send a few lines about the problem; I reply within 24 hours."
      />

      <section className="section section--flush" aria-label="Contact details and inquiry form">
        <div className="wrap contact-grid">
          <div className="contact-copy">
            <a className="contact-email" href={email.href}>
              {email.val}
            </a>
            <dl className="contact-list">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="label">{d.label}</dt>
                  <dd>{d.node}</dd>
                </div>
              ))}
            </dl>
            <ul className="btns" aria-label="Profiles">
              {SOCIALS.map((s) => (
                <li key={s.key}>
                  <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-link">
                    <SocialIcon name={s.key} size={18} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Reveal as="div" className="contact-form">
            <h2 className="label" style={{ marginBottom: 20 }}>
              Project inquiry
            </h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}
