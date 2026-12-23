import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Send } from "lucide-react";
import Reveal from "./Reveal";
import { CONTACT_INFO, SOCIALS } from "../data/content";
import { sendContactEmail } from "../lib/emailjs";

export default function Contact() {
  const [form, setForm] = useState({ fname: "", lname: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      await sendContactEmail(form);
      setDone(true);
      setForm({ fname: "", lname: "", email: "", subject: "", message: "" });
    } catch {
      setError("Your message didn't send. Try again, or email me directly at the address on the left.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <div className="wrap grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <Reveal className="min-w-0">
          <div className="sec-head">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-h" data-split className="h2">
              Let's work together.
            </h2>
            <p className="lede">
              I'm open to freelance projects, full-time roles and collaborations. A MERN app, a GHL integration
              or something more custom: tell me about it.
            </p>
          </div>

          <dl className="border-t border-hair mb-8">
            {CONTACT_INFO.map((it) => (
              <div key={it.label} className="grid grid-cols-[130px_minmax(0,1fr)] gap-4 py-4 border-b border-hair">
                <dt className="label">{it.label}</dt>
                <dd className="text-ink break-words">
                  {it.href ? (
                    <a href={it.href} className="inline-block max-w-full py-1.5 -my-1.5 [overflow-wrap:anywhere] hover:text-lime transition-colors duration-300">
                      {it.val}
                    </a>
                  ) : (
                    it.val
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="btns">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.link} target="_blank" rel="noopener noreferrer" className="btn">
                {s.label} ↗
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal className="sheet min-w-0">
          <form onSubmit={submit} className="grid gap-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ct-fname" className="label block mb-2">
                  First name
                </label>
                <input id="ct-fname" name="fname" value={form.fname} onChange={change} placeholder="John" required className="field" />
              </div>
              <div>
                <label htmlFor="ct-lname" className="label block mb-2">
                  Last name
                </label>
                <input id="ct-lname" name="lname" value={form.lname} onChange={change} placeholder="Doe" className="field" />
              </div>
            </div>

            <div>
              <label htmlFor="ct-email" className="label block mb-2">
                Email address
              </label>
              <input
                id="ct-email"
                type="email"
                name="email"
                value={form.email}
                onChange={change}
                placeholder="john@example.com"
                required
                className="field"
              />
            </div>

            <div>
              <label htmlFor="ct-subject" className="label block mb-2">
                Subject
              </label>
              <input
                id="ct-subject"
                name="subject"
                value={form.subject}
                onChange={change}
                placeholder="Project collaboration, freelance, hiring..."
                className="field"
              />
            </div>

            <div>
              <label htmlFor="ct-message" className="label block mb-2">
                Message
              </label>
              <textarea
                id="ct-message"
                name="message"
                value={form.message}
                onChange={change}
                placeholder="Tell me about your project or what you're looking for..."
                required
                rows={5}
                className="field resize-none"
              />
            </div>

            <button type="submit" className="btn btn-solid w-full" disabled={sending}>
              <Send size={14} /> {sending ? "Sending..." : "Send message"}
            </button>

            <AnimatePresence>
              {done && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center justify-center gap-2 text-sm text-ink"
                  role="status"
                >
                  <CircleCheck size={16} className="text-lime" /> Message sent. I'll reply within 24 hours.
                </motion.p>
              )}
            </AnimatePresence>

            {error && (
              <p className="text-sm text-ink text-center" role="alert">
                {error}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
