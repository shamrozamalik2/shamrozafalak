import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Plug, ScanBarcode, UsersRound } from "lucide-react";
import { STATEMENT } from "../data/site";

const ICONS = { counter: ScanBarcode, crm: Plug, team: UsersRound };
const plain = STATEMENT.map((s) => s.text).join(" ");

// Words in reading order; the first word of a clause carries its icon.
const TOKENS = STATEMENT.flatMap((s) => s.text.split(" ").map((word, i) => ({ word, icon: i === 0 ? s.icon : undefined })));

function Token({ token, progress, start }) {
  const opacity = useTransform(progress, [start, start + 0.08], [0.16, 1]);
  const scale = useTransform(progress, [start, start + 0.08], [0.5, 1]);
  const word = <motion.span style={{ opacity }}>{token.word}</motion.span>;
  if (!token.icon) return word;
  const Icon = ICONS[token.icon];
  return (
    <span className="statement-pair">
      <motion.span className="statement-icon" style={{ opacity, scale }}>
        <Icon size="0.56em" strokeWidth={2} />
      </motion.span>
      {word}
    </span>
  );
}

// A single large sentence whose words light up as it scrolls through the screen.
export default function Statement() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  return (
    <section className="statement" aria-label="What I do">
      <div className="wrap">
        {reduced ? (
          <p className="statement-text">{plain}</p>
        ) : (
          <>
            <p className="sr-only">{plain}</p>
            <p ref={ref} className="statement-text" aria-hidden="true">
              {TOKENS.map((t, i) => (
                <Fragment key={i}>
                  <Token token={t} progress={scrollYProgress} start={(i / TOKENS.length) * 0.92} />{" "}
                </Fragment>
              ))}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
