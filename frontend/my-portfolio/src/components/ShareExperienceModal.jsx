import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Star, X } from "lucide-react";
import { createReview } from "../lib/reviewsApi";

const EASE = [0.22, 0.8, 0.2, 1];

export default function ShareExperienceModal({ open, onClose, onCreated }) {
  const [form, setForm] = useState({ name: "", role: "", quote: "", website: "" });
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const reset = () => {
    setForm({ name: "", role: "", quote: "", website: "" });
    setRating(5);
    setDone(false);
    setError("");
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const review = await createReview({ ...form, rating });
      onCreated?.(review);
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-dialog-h"
        >
          <div className="absolute inset-0 bg-ground/85 backdrop-blur-sm" onClick={handleClose} />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: EASE }}
            data-lenis-prevent
            className="sheet relative w-full max-w-lg max-h-[calc(100svh-32px)] overflow-y-auto"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="absolute top-5 right-5 text-ink-2 hover:text-ink transition-colors duration-300"
            >
              <X size={18} />
            </button>

            {done ? (
              <div className="text-center py-8">
                <CircleCheck size={36} className="mx-auto text-lime mb-4" />
                <h3 id="review-dialog-h" className="font-display text-2xl font-bold tracking-tight mb-2">
                  Thank you!
                </h3>
                <p className="text-ink-2 text-sm mb-8">Your review is live and has joined the others on the page.</p>
                <button type="button" onClick={handleClose} className="btn btn-solid">
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="eyebrow">Share your experience</p>
                <h3 id="review-dialog-h" className="font-display text-2xl font-bold tracking-tight mt-3 mb-1">
                  Leave a review
                </h3>
                <p className="text-sm text-ink-2 mb-7">Worked with me on a project? I'd love to hear how it went.</p>

                <form onSubmit={submit} className="grid gap-5">
                  <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="rv-website">Leave this field empty</label>
                    <input
                      id="rv-website"
                      name="website"
                      value={form.website}
                      onChange={change}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rv-name" className="label block mb-2">
                        Name
                      </label>
                      <input
                        id="rv-name"
                        name="name"
                        value={form.name}
                        onChange={change}
                        placeholder="Jane Doe"
                        required
                        maxLength={80}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="rv-role" className="label block mb-2">
                        Role / Company
                      </label>
                      <input
                        id="rv-role"
                        name="role"
                        value={form.role}
                        onChange={change}
                        placeholder="Founder, Acme Inc."
                        maxLength={120}
                        className="field"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="label block mb-2">Rating</span>
                    <div className="flex gap-1.5" onMouseLeave={() => setHoverRating(0)}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRating(n)}
                          onMouseEnter={() => setHoverRating(n)}
                          aria-label={`Rate ${n} out of 5`}
                          aria-pressed={rating === n}
                          className="p-0.5"
                        >
                          <Star
                            size={22}
                            className={n <= (hoverRating || rating) ? "fill-lime text-lime" : "text-hair-strong"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rv-quote" className="label block mb-2">
                      Your review
                    </label>
                    <textarea
                      id="rv-quote"
                      name="quote"
                      value={form.quote}
                      onChange={change}
                      placeholder="What was it like working together?"
                      required
                      maxLength={500}
                      rows={4}
                      className="field resize-none"
                    />
                  </div>

                  <button type="submit" className="btn btn-solid w-full" disabled={sending}>
                    {sending ? "Submitting..." : "Submit review"}
                  </button>

                  {error && <p className="text-sm text-ink text-center">{error}</p>}
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
