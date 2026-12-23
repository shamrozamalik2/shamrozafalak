import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 0.8, 0.2, 1];

// One-shot entry reveal. Fires once and never un-reveals; with reduced motion it renders the
// finished state straight away, so the reduced-motion page is simply the completed page.
export default function Reveal({ as = "div", delay = 0, children, ...rest }) {
  const reduced = useReducedMotion();

  if (reduced) {
    const Tag = as;
    return <Tag {...rest}>{children}</Tag>;
  }

  // framer-motion has a motion component for every HTML tag (motion.figure, motion.article, ...).
  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
