import { Plus } from "lucide-react";
import { FAQ, pageHref } from "../data/site";

// Native <details> sharing one name, so opening a question closes the last one.
export default function Faq() {
  return (
    <section className="section faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <div className="faq-intro">
          <h2 id="faq-h" className="h2">
            Questions people ask first
          </h2>
          <p className="lede">Something else on your mind? Ask me directly.</p>
          <a className="text-link" href={pageHref("contact")}>
            Send a question
          </a>
        </div>
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>
                {f.q}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
