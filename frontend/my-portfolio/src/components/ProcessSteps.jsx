import Reveal from "./Reveal";
import { PROCESS } from "../data/site";

export default function ProcessSteps() {
  return (
    <section className="section" aria-labelledby="process-h">
      <div className="wrap">
        <div className="sec-head-split">
          <h2 id="process-h" className="h2">
            How a project moves
          </h2>
          <p className="lede">Four steps, in order. Each one ends with something you can see before the next begins.</p>
        </div>
        <ol className="steps">
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.title} className="step" delay={i * 0.06}>
              <p className="label">Step {i + 1}</p>
              <h3 className="step-title">{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
