// Adapted from Vengeance UI — Stagger Text (https://www.vengenceui.com).
// Converted to JavaScript. Words (or letters) rise out of a mask once, when scrolled into view.
// Screen readers get the plain sentence; with reduced motion it renders as plain text.
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const item = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.6, ease: EASE } },
};

export default function StaggerText({ children, delay = 0, divideBy = "word" }) {
  const reduced = useReducedMotion();
  const text = String(children);
  if (reduced) return text;

  const parts = divideBy === "letter" ? text.split("") : text.split(" ");
  const stagger = divideBy === "letter" ? 0.02 : 0.05;

  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        variants={container(stagger, delay)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        style={{ display: "inline" }}
      >
        {parts.map((part, i) => (
          <span key={i} className="inline-block overflow-hidden align-top">
            <motion.span variants={item} className="inline-block will-change-transform">
              {divideBy === "letter" ? (part === " " ? " " : part) : i < parts.length - 1 ? part + " " : part}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </>
  );
}
