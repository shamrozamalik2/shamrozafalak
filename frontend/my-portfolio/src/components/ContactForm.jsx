import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { CONTACT_INFO } from "../data/content";
import { SERVICES } from "../data/site";
import { sendContactEmail } from "../lib/emailjs";

const email = CONTACT_INFO.find((c) => c.label === "Email");
const EMPTY = { fname: "", lname: "", email: "", subject: "", message: "" };

// The project inquiry form (sent through EmailJS), shared by the Home and Contact pages. `idPrefix`
// keeps field ids unique if the form ever appears twice.
export default function ContactForm({ idPrefix = "ct", showServices = true }) {
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  // A service chip fills the subject, so the inquiry arrives already labelled.
  const pickService = (title) => setForm((f) => ({ ...f, subject: title }));
  const id = (name) => `${idPrefix}-${name}`;

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    setDone(false);
    try {
      await sendContactEmail(form);
      setDone(true);
      setForm(EMPTY);
    } catch {
      setError(`Your message didn't send. Try again, or email me directly at ${email.val}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-6">
      {showServices && (
        <fieldset>
          <legend className="label">What do you need?</legend>
          <div className="chips" style={{ marginTop: 10 }}>
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={form.subject === s.title ? "chip is-on" : "chip"}
                aria-pressed={form.subject === s.title}
                onClick={() => pickService(s.title)}
              >
                {s.title}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor={id("fname")} className="label block">
            First name
          </label>
          <input id={id("fname")} name="fname" value={form.fname} onChange={change} required autoComplete="given-name" className="field" />
        </div>
        <div>
          <label htmlFor={id("lname")} className="label block">
            Last name
          </label>
          <input id={id("lname")} name="lname" value={form.lname} onChange={change} autoComplete="family-name" className="field" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor={id("email")} className="label block">
            Email address
          </label>
          <input id={id("email")} type="email" name="email" value={form.email} onChange={change} required autoComplete="email" className="field" />
        </div>
        <div>
          <label htmlFor={id("subject")} className="label block">
            Subject
          </label>
          <input id={id("subject")} name="subject" value={form.subject} onChange={change} placeholder="A SaaS product, a POS, a GHL integration…" className="field" />
        </div>
      </div>

      <div>
        <label htmlFor={id("message")} className="label block">
          How can I help you?
        </label>
        <textarea
          id={id("message")}
          name="message"
          value={form.message}
          onChange={change}
          placeholder="What are you building, and where are you stuck?"
          required
          rows={5}
          className="field resize-none"
        />
      </div>

      <button type="submit" className="btn btn-solid form-submit" disabled={sending}>
        {sending ? "Sending…" : "Send message"}
      </button>

      {done && (
        <p className="flex items-center gap-2" role="status">
          <CircleCheck size={17} className="text-olive" /> Message sent. I'll reply within 24 hours.
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
